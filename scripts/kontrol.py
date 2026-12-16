#!/usr/bin/env python3
"""Ders sayfalarını yayınlamadan önce denetler. Yalnızca standart kütüphane.

Kullanım: python3 scripts/kontrol.py
"""
import re
import subprocess
import sys
from html.parser import HTMLParser
from pathlib import Path

KOK = Path(__file__).resolve().parent.parent
GEREKEN = ["test-alani", "kart-alani", "olcut-alani", "test", "kartlar", "bitis", "atlanan"]
BOS = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"}
YASAK_UZANTI = {".pdf", ".epub", ".mobi", ".azw3"}
hata, uyari = [], []


class Sayfa(HTMLParser):
    def __init__(self):
        super().__init__()
        self.idler, self.baglar, self.yigin, self.kelime, self.bozuk = [], [], [], 0, []

    def handle_starttag(self, etiket, oz):
        oz = dict(oz)
        if oz.get("id"):
            self.idler.append(oz["id"])
        for ad in ("href", "src"):
            if oz.get(ad):
                self.baglar.append(oz[ad])
        if etiket not in BOS and "svg" not in self.yigin:
            self.yigin.append(etiket)

    def handle_endtag(self, etiket):
        if etiket in self.yigin:
            while self.yigin[-1] != etiket:
                acik = self.yigin.pop()
                if acik not in ("p", "li", "svg"):
                    self.bozuk.append(f"<{acik}> satır {self.getpos()[0]} civarında kapanmamış")
            self.yigin.pop()

    def handle_data(self, veri):
        if not {"script", "style"} & set(self.yigin):
            self.kelime += len(veri.split())


def sayfa_denetle(yol, ders_mi):
    metin = yol.read_text(encoding="utf-8")
    ad = yol.relative_to(KOK)
    s = Sayfa()
    s.feed(metin)
    hata.extend(f"{ad}: {b}" for b in s.bozuk)
    if "DOLDUR" in metin:
        hata.append(f"{ad}: doldurulmamış şablon alanı (DOLDUR) var")
    for i in {i for i in s.idler if s.idler.count(i) > 1}:
        hata.append(f"{ad}: '{i}' id'si birden fazla kullanılmış")
    for b in s.baglar:
        if re.match(r"(https?:|data:|mailto:)", b):
            continue
        dosya, _, capa = b.partition("#")
        if dosya and not (yol.parent / dosya).exists():
            hata.append(f"{ad}: kırık bağlantı {b}")
        if capa and not dosya and capa not in s.idler:
            hata.append(f"{ad}: sayfada #{capa} yok")
    if not ders_mi:
        return
    for i in GEREKEN:
        if i not in s.idler:
            hata.append(f"{ad}: id='{i}' bölümü eksik")
    if f"id: '{yol.parent.name}'" not in metin:
        hata.append(f"{ad}: DERS({{ id }}) klasör adıyla aynı değil")
    if 'class="deney"' not in metin:
        uyari.append(f"{ad}: hiç deney yok")
    if s.kelime > 4200:
        uyari.append(f"{ad}: {s.kelime} kelime, bir blok için uzun. İkiye bölmeyi düşün")


def main():
    kayit = (KOK / "dersler.js").read_text(encoding="utf-8")
    kayitli = re.findall(r"\{\s*id:\s*'([^']+)'", kayit)
    klasor = {p.parent.name for p in (KOK / "dersler").glob("*/index.html")}
    for i in {i for i in kayitli if kayitli.count(i) > 1}:
        hata.append(f"dersler.js: '{i}' iki kez kayıtlı")
    hata.extend(f"dersler.js: '{i}' kayıtlı ama sayfası yok" for i in set(kayitli) - klasor)
    hata.extend(f"dersler/{i}: dersler.js'e eklenmemiş" for i in klasor - set(kayitli))

    sayfa_denetle(KOK / "index.html", False)
    for p in sorted((KOK / "dersler").glob("*/index.html")):
        sayfa_denetle(p, True)

    git = subprocess.run(["git", "ls-files", "-z"], cwd=KOK, capture_output=True, text=True, encoding="utf-8")
    for f in filter(None, git.stdout.split("\0")):
        p = Path(f)
        if p.suffix.lower() in YASAK_UZANTI or (p.parts[0] == "kaynaklar" and p.name != "BENI-OKU.md"):
            hata.append(f"{f}: kaynak dosyası Git'e girmiş. Çıkar: git rm --cached \"{f}\"")
    if "KULLANICI_ADIN" in (KOK / "README.md").read_text(encoding="utf-8"):
        uyari.append("README.md: KULLANICI_ADIN yerine GitHub kullanıcı adını yaz")

    for u in uyari:
        print("uyarı:", u)
    for h in hata:
        print("HATA:", h)
    print(f"{len(kayitli)} ders denetlendi, {len(hata)} hata, {len(uyari)} uyarı.")
    return bool(hata)


if __name__ == "__main__":
    sys.exit(main())
