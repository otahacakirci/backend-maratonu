# Deneyler

Backend maratonu derslerindeki "Kendin yaz" görevlerinin kodu. Her deney, tahminini bir assertion olarak yazdığın bir JUnit testi. Zamanla bu depo senin kanıt arşivin olur: bir kavramı unuttuğunda testine dönüp kendi gözünle gördüğün şeyi yeniden çalıştırırsın.

## Kurulum

JDK 25 yeterli. Maven kurmana gerek yok, `mvnw` ilk çalıştırmada indirir.

```bash
./mvnw test          # Windows'ta: mvnw.cmd test
./mvnw -q test -Dtest=MutlakDegerTest
```

## Düzen

- Her ders bir paket: `src/test/java/deney/m1_02/...`. Paket adı dersin kimliğinin başı (`m1-02-...` → `m1_02`).
- Biçim örneği: `src/test/java/deney/ornek/MutlakDegerTest.java`.
- Görevin iskeletini dersten kopyala, testi çalıştır ve önce **kırmızı** gördüğünden emin ol. Sonra kodu yaz ya da tahminini düzelt.
- Her görevden sonra commit'le: `git commit -m "m1-02: equals ve hashCode sözleşmesi"`. Kırmızıdan yeşile giden yol da öğrenmenin kaydıdır.
- Örnek çözüme ancak test yeşil olduktan sonra ya da 20 dakika takıldıktan sonra bak.

Bu depo kişisel; GitHub'da **özel** (private) tut.
