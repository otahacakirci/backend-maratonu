# Backend maratonu

Java ve Spring ile backend mühendisliğine giden 26 haftalık yolun Türkçe ders notları.

**Dersleri oku:** https://otahacakirci.github.io/backend-maratonu/

Her ders tek oturumluk bir çalışma bloğu: kısa anlatım, kendi bilgisayarında yapacağın ve çıktısını önceden tahmin edeceğin deneyler, test ve Anki kartları. Sıralama [yol-haritasi.md](yol-haritasi.md) dosyasından geliyor.

## Nasıl kullanılır

- Isınma sorularını notlara bakmadan çöz. Önceki derslerden gelirler; unuttuğunu görmek tekrarın kendisi.
- Baştaki soruyu sayfadaki kutuya cevapla, sonunda yeniden cevaplayıp karşılaştır.
- Deneylerde komutu çalıştırmadan önce tahminini yaz. Yazmadan çıktı açılmaz; öğrenmenin çoğu orada oluyor.
- Testi yukarı bakmadan çöz, kartları indirip Anki'ye aktar. Hafta sonu ana sayfadaki **Haftalık tekrar** ile bütün derslerden karışık soru çöz; oradan bütün kartları tek dosya olarak da indirebilirsin. Kartlar kimlik taşıdığı için yeniden içe aktarmak kopya üretmez.

Yazdıkların, test puanların ve ölçüt işaretlerin yalnızca tarayıcının yerel depolamasında durur, repoya ya da bir sunucuya gitmez. Aynı dersi başka bir tarayıcıda ya da internetsiz kopyada açarsan oradaki kayıt ayrıdır. Bitiş bölümündeki "Yazdıklarımı günlüğe kopyala" düğmesiyle hepsini dışarı alabilirsin.

## Deneyler deposu

M1'den itibaren her derste "Kendin yaz" görevleri var: dersin verdiği iskeleti kendi deponda JUnit testi olarak tamamlıyorsun. Depoyu bir kez kur (Git Bash'te, bu reponun klasöründeyken):

```bash
cp -r deneyler-iskelet ../backend-maratonu-deneyler
cd ../backend-maratonu-deneyler
git init -b main && git add . && git commit -m "Deneyler iskeleti"
./mvnw test
```

Sonra GitHub'da **özel** bir depo açıp push'layabilirsin. Ayrıntılar `deneyler-iskelet/README.md` içinde.

## Tekrar

Her dersin çıkış ölçütleri bir aralıklı tekrar takvimine girer. Claude Code'da `/tekrar` yazınca tekrarı gelen ölçütlerden notsuz, açık uçlu sorular gelir; cevabın değerlendirilir ve sonuca göre bir sonraki tekrar 1 ile 35 gün sonrasına konur. Dersin sonunda "Özeti kopyala" metnini `/tekrar` ile yapıştırırsan kendi işaretlerin de takvime girer. Kırmızı kalanlar bir sonraki dersin ısınmasına eklenir.

Takvim `ilerleme/tekrar.json` dosyasında, yalnızca senin bilgisayarında durur. Durumu görmek için: `python3 scripts/tekrar.py durum`.

İnternetsiz okumak için repoyu indirip `index.html` dosyasını tarayıcıda açman yeterli, kurulum gerekmez.

## Dersler nasıl hazırlanıyor

Dersleri Claude Code ile, kendi öğrenme sürecimin parçası olarak hazırlıyorum. Komut ve kod çıktıları gerçekten çalıştırılarak alınıyor, her sayfanın sonunda kaynakları var. Yine de hata olabilir; görürsen issue aç.

Aynı düzeni kendi yol haritan için kullanmak istersen: `yol-haritasi.md` dosyasını değiştir, Claude Code'da `/ders` yazıp o günün planını yapıştır. Kurallar [CLAUDE.md](CLAUDE.md) ve [.claude/skills/ders/SKILL.md](.claude/skills/ders/SKILL.md) içinde.

## Lisans

Ders metinleri [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.tr) ile paylaşılıyor: kaynak göstererek, ticari olmayan amaçla, aynı lisansla kullanabilirsin. Derslerin dayandığı kitaplar yazarlarına aittir ve bu repoda yer almaz.
