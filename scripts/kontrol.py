#!/usr/bin/env python3
"""Ders sayfalarını yayınlamadan önce denetler. Yalnızca standart kütüphane;
Node.js varsa sayfalardaki JavaScript'i de denetler.

Kullanım: python3 scripts/kontrol.py
"""
import re
import shutil
import subprocess
import sys
from html.parser import HTMLParser
from pathlib import Path

KOK = Path(__file__).resolve().parent.parent
GEREKEN = ["soru", "soru-karsilastir", "test-alani", "kart-alani", "olcut-alani", "test", "kartlar", "bitis", "atlanan", "vakalar"]
BOS = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"}
YASAK_UZANTI = {".pdf", ".epub", ".mobi", ".azw3"}
hata, uyari = [], []


# Betikleri çalıştırmadan ayrıştırır, DERS({...}) verisinin tutarlılığına bakar.
JS = r"""
const fs = require('fs'), path = require('path'), [tur, yol] = process.argv.slice(1), metin = fs.readFileSync(yol, 'utf8'), sorun = [];
const betikler = tur === 'js' ? [metin] : [...metin.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
for (const b of betikler) {
  try { new Function(b); } catch (e) { sorun.push('JavaScript hatası: ' + e.message + " (metindeki kesme işaretlerine bak)"); continue; }
  const i = b.lastIndexOf('\nDERS({'); if (i < 0) continue;
  let d; try { new Function('DERS', b.slice(i))(x => d = x); } catch (e) { sorun.push('DERS verisi okunamadı: ' + e.message); continue; }
  for (const [ad, sorular] of [['testin', d.test || []], ['ısınmanın', d.isinma || []]]) {
    sorular.forEach(([s, o, n, a, kaynak], k) => {
      if (!Array.isArray(o) || !o[n] || !a) sorun.push(`${ad} ${k + 1}. sorusunda şık, doğru indeks ya da açıklama eksik`);
      if (ad === 'ısınmanın' && (!kaynak || !fs.existsSync(path.join(path.dirname(yol), '..', kaynak, 'index.html')))) sorun.push(`${ad} ${k + 1}. sorusunun kaynak dersi yok ya da bulunamadı: ${kaynak}`);
    });
    // Şıklar ekranda karıştırılır, ama uzunluk yine ipucu verir: doğru şık çoğunlukla en uzun olmasın.
    const boy = x => x.replace(/<[^>]+>/g, '').length;
    const uzun = sorular.filter(([, o, n]) => Array.isArray(o) && o.every((x, j) => j === n || boy(x) < boy(o[n]))).length;
    if (sorular.length >= 5 && uzun / sorular.length > 0.4) sorun.push(`${ad} ${sorular.length} sorusunun ${uzun} tanesinde doğru şık en uzun şık. Çeldiricileri uzat`);
  }
  for (const ad of ['olcutler', 'test', 'kartlar']) if (!(d[ad] || []).length) sorun.push(ad + ' boş');
}
console.log(sorun.join('\n'));
"""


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


def js_denetle(yol, tur):
    if not shutil.which("node"):
        return
    s = subprocess.run(["node", "-e", JS, "--", tur, str(yol)], capture_output=True, text=True, encoding="utf-8")
    for satir in (s.stdout + s.stderr).strip().splitlines():
        hata.append(f"{yol.relative_to(KOK)}: {satir}")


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
    if ilk_ders_degil(yol.parent.name) and 'id="isinma-alani"' not in metin:
        uyari.append(f"{ad}: ısınma bölümü yok. İlk ders dışında önceki derslerden aralıklı sorular beklenir")
    if not yol.parent.name.startswith("m0-") and 'class="kutu gorev"' not in metin:
        uyari.append(f"{ad}: 'Kendin yaz' görevi yok. M0 dışında her derste 1-3 görev beklenir")
    veri = yol.parent / "veri.js"
    if not veri.exists() or 'src="veri.js"' not in metin:
        hata.append(f"{ad}: ders verisi veri.js dosyasında olmalı ve sayfa onu yüklemeli (şablon: sablon-veri.js)")
    elif f"id: '{yol.parent.name}'" not in veri.read_text(encoding="utf-8"):
        hata.append(f"{veri.relative_to(KOK)}: DERS({{ id }}) klasör adıyla aynı değil")
    derinlik_denetle(ad, metin, s.kelime)


def ilk_ders_degil(ders_id):
    kayit = re.findall(r"\{\s*id:\s*'([^']+)'", (KOK / "dersler.js").read_text(encoding="utf-8"))
    return ders_id in kayit and kayit.index(ders_id) > 0


def derinlik_denetle(ad, metin, kelime):
    """Sığlığın ölçülebilen işaretleri. Geçmesi derslerin derin olduğunu kanıtlamaz."""
    deneyler = re.split(r'<div class="deney">', metin)[1:]
    if len(deneyler) < 3:
        uyari.append(f"{ad}: {len(deneyler)} deney var, en az 3 beklenir")
    for i, d in enumerate(deneyler, 1):
        if "Önce tahmin et" not in d:
            hata.append(f"{ad}: {i}. deneyde 'Önce tahmin et' sorusu yok")
        if "<details" not in d:
            hata.append(f"{ad}: {i}. deneyde kapalı çıktı bölümü yok")
    vaka = len(re.findall(r'class="kutu vaka"', metin))
    if vaka < 3:
        hata.append(f"{ad}: {vaka} vaka var, en az 3 gerekir")
    if 'class="derin"' not in metin:
        uyari.append(f"{ad}: hiç 'Derine in' bölümü yok")
    if kelime < 2500:
        uyari.append(f"{ad}: {kelime} kelime, muhtemelen sığ. Derinlik standardını yeniden uygula")
    if kelime > 5500:
        uyari.append(f"{ad}: {kelime} kelime, bir blok için uzun. İkiye bölmeyi düşün")


def main():
    kayit = (KOK / "dersler.js").read_text(encoding="utf-8")
    kayitli = re.findall(r"\{\s*id:\s*'([^']+)'", kayit)
    klasor = {p.parent.name for p in (KOK / "dersler").glob("*/index.html")}
    for i in {i for i in kayitli if kayitli.count(i) > 1}:
        hata.append(f"dersler.js: '{i}' iki kez kayıtlı")
    hata.extend(f"dersler.js: '{i}' kayıtlı ama sayfası yok" for i in set(kayitli) - klasor)
    hata.extend(f"dersler/{i}: dersler.js'e eklenmemiş" for i in klasor - set(kayitli))

    if not shutil.which("node"):
        uyari.append("Node.js bulunamadı, JavaScript denetlenmedi. Sayfaları tarayıcıda açıp bak")
    js_denetle(KOK / "dersler.js", "js")
    js_denetle(KOK / "index.html", "html")
    sayfa_denetle(KOK / "index.html", False)
    for p in sorted((KOK / "dersler").glob("*/index.html")):
        sayfa_denetle(p, True)
        js_denetle(p, "html")
        if (p.parent / "veri.js").exists():
            js_denetle(p.parent / "veri.js", "js")
    for p in ("tekrar.html",):
        if (KOK / p).exists():
            sayfa_denetle(KOK / p, False)
            js_denetle(KOK / p, "html")

    git = subprocess.run(["git", "ls-files", "-z"], cwd=KOK, capture_output=True, text=True, encoding="utf-8")
    for f in filter(None, git.stdout.split("\0")):
        p = Path(f)
        if p.parts[0] == "ilerleme":
            hata.append(f"{f}: kişisel ilerleme dosyası Git'e girmiş. Çıkar: git rm --cached \"{f}\"")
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
