#!/usr/bin/env python3
"""Çıkış ölçütleri için aralıklı tekrar takvimi. /tekrar ve /ders skill'leri kullanır.

Durum yalnızca bu makinede, ilerleme/tekrar.json dosyasında durur; Git'e girmez.
Her ölçüt bir Leitner kutusundadır. Kırmızı kutu 1'e döner, sarı yerinde kalır,
yeşil bir kutu ilerler. Kutunun aralığı bir sonraki tekrarın tarihini belirler.

Kullanım (Windows'ta python3 yerine python):
  python3 scripts/tekrar.py esitle              derslerdeki yeni ölçütleri takvime ekler
  python3 scripts/tekrar.py sirada [N]          bugün tekrarı gelen en çok N ölçüt (varsayılan 6)
  python3 scripts/tekrar.py kaydet ANAHTAR SONUC [NOT]
                                                SONUC: kirmizi | sari | yesil (ya da 0 | 1 | 2)
  python3 scripts/tekrar.py ozet < ozet.txt     ders sayfasındaki "Özeti kopyala" metnini işler
                                                (dersten hemen sonraki yeşil, sarı sayılır)
  python3 scripts/tekrar.py durum               kırmızılar, yakında gelenler ve modül oranları
"""
import json
import os
import re
import sys
from datetime import date, timedelta
from pathlib import Path

KOK = Path(__file__).resolve().parent.parent
DOSYA = KOK / "ilerleme" / "tekrar.json"
ARALIK = {1: 1, 2: 3, 3: 7, 4: 16, 5: 35}  # kutu: gün
SONUC = {"kirmizi": 0, "kırmızı": 0, "0": 0, "sari": 1, "sarı": 1, "1": 1, "yesil": 2, "yeşil": 2, "2": 2}
AD = ["kırmızı", "sarı", "yeşil"]

for akis in (sys.stdout, sys.stderr):
    if hasattr(akis, "reconfigure"):
        akis.reconfigure(encoding="utf-8")


def bugun():
    # TEKRAR_BUGUN=2027-01-05 gibi bir değer, takvimi denemek için tarihi taklit eder.
    return date.fromisoformat(os.environ["TEKRAR_BUGUN"]) if os.environ.get("TEKRAR_BUGUN") else date.today()


def oku():
    if DOSYA.exists():
        return json.loads(DOSYA.read_text(encoding="utf-8"))
    return {"olcutler": {}}


def yaz(durum):
    DOSYA.parent.mkdir(exist_ok=True)
    DOSYA.write_text(json.dumps(durum, ensure_ascii=False, indent=1), encoding="utf-8")


def js_dizgileri(metin, bas):
    """metin[bas:] içindeki JS dizi literalindeki dizgileri sırayla döndürür (']' ile biter)."""
    sonuc, i = [], bas
    while i < len(metin):
        c = metin[i]
        if c == "]":
            return sonuc
        if c in "'\"`":
            j, parca = i + 1, []
            while metin[j] != c:
                if metin[j] == "\\":
                    j += 1
                parca.append(metin[j])
                j += 1
            sonuc.append("".join(parca))
            i = j
        i += 1
    return sonuc


def dersler():
    """dersler.js sırasıyla (id, modül, ad, ölçütler)."""
    kayit = (KOK / "dersler.js").read_text(encoding="utf-8")
    for m in re.finditer(r"\{\s*id:\s*'([^']+)',\s*modul:\s*'([^']+)',\s*ad:\s*(['\"`])(.*?)\3", kayit):
        klasor = KOK / "dersler" / m.group(1)
        sayfa = klasor / "veri.js" if (klasor / "veri.js").exists() else klasor / "index.html"
        if not sayfa.exists():
            continue
        metin = sayfa.read_text(encoding="utf-8")
        o = re.search(r"olcutler:\s*\[", metin)
        yield m.group(1), m.group(2), m.group(4), js_dizgileri(metin, o.end()) if o else []


def duz(h):
    return re.sub(r"\s+", " ", re.sub(r"<[^>]+>", "", h)).replace("&lt;", "<").replace("&gt;", ">").replace("&amp;", "&").strip()


def esitle(durum, sessiz=False):
    yeni = 0
    for did, modul, ad, olcutler in dersler():
        for i, o in enumerate(olcutler):
            k = f"{did}#{i + 1}"
            if k not in durum["olcutler"]:
                durum["olcutler"][k] = {"ders": did, "modul": modul, "ders_adi": ad, "olcut": duz(o), "kutu": 1,
                                        "sonraki": (bugun() + timedelta(days=1)).isoformat(), "gecmis": []}
                yeni += 1
            else:
                durum["olcutler"][k].update(olcut=duz(o), ders_adi=ad, modul=modul)
    if not sessiz:
        print(f"{yeni} yeni ölçüt eklendi, toplam {len(durum['olcutler'])}.")


def kaydet(durum, k, sonuc, not_=""):
    if k not in durum["olcutler"]:
        sys.exit(f"'{k}' bulunamadı. Önce: tekrar.py esitle")
    s = SONUC.get(sonuc.lower())
    if s is None:
        sys.exit("Sonuç kirmizi, sari ya da yesil olmalı.")
    o = durum["olcutler"][k]
    o["kutu"] = 1 if s == 0 else o["kutu"] if s == 1 else min(o["kutu"] + 1, max(ARALIK))
    o["sonraki"] = (bugun() + timedelta(days=ARALIK[o["kutu"]])).isoformat()
    o["gecmis"].append({"tarih": bugun().isoformat(), "sonuc": AD[s], "not": not_})
    print(f"{k}: {AD[s]}, kutu {o['kutu']}, sonraki tekrar {o['sonraki']}")


def son(o):
    return o["gecmis"][-1]["sonuc"] if o["gecmis"] else "yeni"


def sirada(durum, n):
    gelen = [(k, o) for k, o in durum["olcutler"].items() if o["sonraki"] <= bugun().isoformat()]
    # Önce kırmızılar, sonra en çok gecikenler. Aynı dersten art arda gelmesin diye derslere dağıt.
    gelen.sort(key=lambda x: (son(x[1]) != "kırmızı", x[1]["sonraki"]))
    secilen, kullanilan = [], set()
    for tur in (0, 1):
        for k, o in gelen:
            if len(secilen) < n and k not in {s[0] for s in secilen} and (tur or o["ders"] not in kullanilan):
                secilen.append((k, o))
                kullanilan.add(o["ders"])
    if not secilen:
        yakin = min((o["sonraki"] for o in durum["olcutler"].values()), default=None)
        print("Bugün tekrarı gelen ölçüt yok." + (f" En yakını {yakin}." if yakin else ""))
    for k, o in secilen:
        gec = (bugun() - date.fromisoformat(o["sonraki"])).days
        print(f"{k} | {o['modul']} | son: {son(o)} | kutu {o['kutu']}" + (f" | {gec} gün gecikmiş" if gec else ""))
        print(f"  {o['olcut']}")
        notlar = [g["not"] for g in o["gecmis"] if g["not"]]
        if notlar:
            print(f"  son not: {notlar[-1]}")
    print(f"Toplam {len(gelen)} ölçütün tekrarı gelmiş, {len(secilen)} tanesi seçildi.")


def ozet(durum, metin):
    baslik = re.search(r"^(.*?) dersini çalıştım", metin, re.M)
    adaylar = [(k, o) for k, o in durum["olcutler"].items() if baslik and o["ders_adi"] == baslik.group(1).strip()]
    adaylar = adaylar or list(durum["olcutler"].items())  # sayfa başlığı ders adından farklıysa bütün ölçütlerde ara
    n = 0
    for m in re.finditer(r"^- (Kırmızı|Sarı|Yeşil): (.+)$", metin, re.M):
        for k, o in adaylar:
            if o["olcut"] == m.group(2).strip():
                # Dersten hemen sonra verilen "yeşil" iyimserdir: kutu ilerlemez, yeşil /tekrar'da kazanılır.
                sonuc = "sari" if m.group(1) == "Yeşil" else m.group(1)
                kaydet(durum, k, sonuc, f"ders sonu öz değerlendirme: {m.group(1).lower()}")
                n += 1
                break
        else:
            print(f"Eşleşmedi: {m.group(2)[:70]}")
    print(f"{n} ölçüt işlendi.")


def durum_yaz(durum):
    o = durum["olcutler"]
    kirmizi = [(k, x) for k, x in o.items() if son(x) == "kırmızı"]
    print(f"Kırmızı ({len(kirmizi)}):")
    for k, x in kirmizi:
        print(f"  {k} | {x['olcut']}" + (f" | not: {x['gecmis'][-1]['not']}" if x["gecmis"][-1]["not"] else ""))
    hafta = (bugun() + timedelta(days=7)).isoformat()
    print(f"Önümüzdeki 7 günde tekrarı gelecek: {sum(x['sonraki'] <= hafta for x in o.values())}")
    print("Modül | ölçüt | kırmızı | sarı | yeşil | hiç sınanmamış")
    for m in dict.fromkeys(x["modul"] for x in o.values()):
        grup = [son(x) for x in o.values() if x["modul"] == m]
        print(f"{m} | {len(grup)} | " + " | ".join(str(grup.count(a)) for a in AD + ["yeni"]))


def main():
    a = sys.argv[1:]
    if not a or a[0] not in {"esitle", "sirada", "kaydet", "ozet", "durum"}:
        sys.exit(__doc__)
    durum = oku()
    esitle(durum, sessiz=a[0] != "esitle")
    if a[0] == "sirada":
        sirada(durum, int(a[1]) if len(a) > 1 else 6)
    elif a[0] == "kaydet":
        if len(a) < 3:
            sys.exit(__doc__)
        kaydet(durum, a[1], a[2], " ".join(a[3:]))
    elif a[0] == "ozet":
        ozet(durum, sys.stdin.read())
    elif a[0] == "durum":
        durum_yaz(durum)
    yaz(durum)


if __name__ == "__main__":
    main()
