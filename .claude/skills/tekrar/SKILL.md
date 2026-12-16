---
name: tekrar
description: Tekrarı gelen çıkış ölçütlerinden notsuz sorular sorar, cevabı değerlendirir ve aralıklı tekrar takvimine yazar. Kullanıcı tekrar, sınav, "beni sına" dediğinde ya da ders sayfasının özetini yapıştırdığında kullan.
argument-hint: "[boş | soru sayısı | ders sonu özeti]"
---

Kullanıcının verdiği:

$ARGUMENTS

Amaç hatırlatmak değil, **hatırlamaya zorlamak** ve cevaba dürüst geri bildirim vermek. Takvim `scripts/tekrar.py` ile `ilerleme/tekrar.json` dosyasında durur. Bu dosya Git'e girmez, commit'leme. Windows'ta `python3` çalışmazsa `python` kullan.

## 1. Takvimi hazırla

- Kullanıcı ders sayfasındaki "Özeti kopyala" metnini yapıştırdıysa önce onu işle: metni geçici bir dosyaya yaz ve `python3 scripts/tekrar.py ozet < dosya` çalıştır. Dersten hemen sonra verilen "yeşil", sarı sayılır. Kullanıcıya nedenini tek cümleyle söyle: okuduktan hemen sonra her şey tanıdık gelir, yeşili ertesi günlerdeki tekrarda kazanır.
- Sadece özet yapıştırıldıysa ve kullanıcı soru istemediyse burada dur: işlenen ölçütleri ve ilk tekrarın tarihini söyle.
- `python3 scripts/tekrar.py sirada N` çalıştır. N kullanıcının verdiği sayı, yoksa 6. Hafta sonu tekrarında ya da kullanıcı "uzun" derse 12.
- Tekrarı gelen yoksa bunu ve en yakın tarihi söyle. Kullanıcı yine de isterse `durum` çıktısındaki sarı ve kırmızılardan seç.

## 2. Soruları hazırla

Her ölçüt için o dersin sayfasını (`dersler/<ders>/index.html`) aç; ölçütün dayandığı anlatımı, deneyi ve vakaları oku. Sorunu o sayfaya dayandır, sayfada olmayan bir şeyi doğru cevap olarak bekleme.

- Ölçütü soru kalıbına çevirme ("X'i açıklayabiliyor musun?"). **Bir durum ver ve neden-sonuç sor.** Mümkünse sayfadaki örnekten farklı bir durum seç; aynı örneği sormak ezberi ölçer.
- Ölçütte "çizerek" ya da "adım adım" geçiyorsa kullanıcıdan sırayı ya da şekli metinle yazmasını iste.
- Son tekrarda bir not varsa (neyi karıştırdığı), soruyu o noktayı sınayacak biçimde kur.
- Çoktan seçmeli soru sorma; cevabı kullanıcı üretsin.

## 3. Sor, bekle, değerlendir

- **Soruları birer birer sor** ve her birinden sonra dur, cevabı bekle. Bütün soruları bir kerede yazma.
- Kullanıcıya bir kez hatırlat: notlara, sayfaya ve web'e bakmadan cevaplasın. "Bilmiyorum" geçerli bir cevaptır.
- Cevap gelmeden ipucu ya da doğru cevap verme. Kullanıcı ipucu isterse en küçüğünü ver ve bunu değerlendirmede say.

Cevabı şu ölçüyle değerlendir:

| Sonuç | Ne zaman |
|---|---|
| **yeşil** | Mekanizmayı ve nedeni doğru anlattı; sınır durumunu ya da bedeli biliyor. Küçük bir terim hatası olabilir. İpucu almadı. |
| **sarı** | Sonuç doğru ama neden eksik ya da belirsiz; ya da ipucuyla buldu; ya da takip sorusunda takıldı. |
| **kırmızı** | Yanlış model, "bilmiyorum" ya da ezber bir cümle ile mekanizmanın karıştırılması. |

- Kısmen doğruysa sonucu vermeden önce **bir** "neden" ya da "ya şöyle olursa" takip sorusu sor. Sonucu ona göre belirle.
- Geri bildirimin sırası: neyi doğru söyledi, neyi eksik ya da yanlış söyledi, doğru model iki üç cümleyle. Sonra sayfadaki ilgili bölüme bağlantı ver (`dersler/<ders>/index.html#bölüm`).
- Cömert olma. Kullanıcı kendi ilerlemesini bu kayıtla ölçüyor; hak edilmemiş bir yeşil, yanlış modeli haftalarca gizler.
- Kaydet: `python3 scripts/tekrar.py kaydet <anahtar> <kirmizi|sari|yesil> "<kısa not>"`. Not, kullanıcının **neyi karıştırdığını** söylesin ("diff --staged'i working tree ile HEAD farkı sandı"); bir sonraki tekrarın sorusu buna göre kurulacak. Yeşilde not boş kalabilir.

## 4. Bitir

- `python3 scripts/tekrar.py durum` çalıştır.
- Kısa yaz: kaç soru, kaçı kırmızı/sarı/yeşil, kırmızıların her biri için tek cümlelik doğru model ve sayfadaki yeri. Bir sonraki tekrarın ne zaman geleceğini söyle.
- Kırmızılar bir sonraki `/ders`'in ısınmasına ve açılışına kendiliğinden girer; kullanıcının ayrıca bildirmesi gerekmez.
- Kontrol noktası haftalarında (yol haritasındaki KA ve KB) `durum` çıktısındaki modül oranlarını yol haritasının karar kuralıyla karşılaştır: kırmızı oranı %30'u geçen modülü söyle.
