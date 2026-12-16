---
name: ders
description: Claude Duet'in verdiği günlük çalışma planından bir ders sayfası üretir. Kullanıcı günlük planını yapıştırdığında ya da yol haritasından bir konu için ders istediğinde kullan.
argument-hint: "[Duet'in günlük planı ya da konu]"
---

Bugünün planı:

$ARGUMENTS

Plan boşsa kullanıcıdan Duet'in planını yapıştırmasını iste.

## 1. Planı oku, kapsamı belirle

- `yol-haritasi.md` içinde ilgili modülü bul. Kaynak satırlarını, işaretlerini ve **çıkış ölçütlerini** al. Ders bu ölçütlere hizmet eder; kitabın içindekiler tablosuna değil.
- `dersler.js` ve varsa aynı modülün önceki dersine bak: neyi zaten anlattık, nerede kaldık?
- `python3 scripts/tekrar.py durum` ve `python3 scripts/tekrar.py sirada 10` çalıştır (Windows'ta `python`). Kırmızı ölçüt varsa ve bugünkü konu ona dayanıyorsa derse o maddeyi tazeleyen kısa bir bölümle başla. Kullanıcı ayrıca kırmızı madde bildirdiyse onu da al. `ilerleme/` yoksa kullanıcı henüz `/tekrar` kullanmamıştır; bu adımı geç.
- **Süre hedefi:** dersin toplamı, plandaki bloğun %75–90'ı olsun. 150 dakikalık bloğa 70 dakikalık ders sığ kalmış demektir; boşluğu yeni konuyla değil, aynı konuda derinlikle doldur. Okuma en çok 40 dakika, zamanın en az yarısı deney, vaka ve testte.
- Blok yetmiyorsa içeriği sıkıştırma; ikiye böl ve bunu kullanıcıya söyle. Derinlikten değil, kapsamdan kıs.
- İşarete göre derinlik: ★★ ve ★ kavramlar aşağıdaki derinlik standardının tamamını karşılar, ◐ bir iki paragraf ya da tablo satırı, ✕ yalnızca "atladıklarım" listesinde.

### Derinlik standardı

Yazmaya başlamadan o günün 3–6 **çekirdek kavramını** seç. Her biri için ders şu beş soruyu cevaplamalı:

1. **Mekanizma:** İçeride adım adım ne oluyor? Hangi veri yapısı, hangi sıra? "X, Y yapar" demek mekanizma değildir.
2. **Kanıt:** Öğrenci bunu kendi gözüyle nerede görür? (dosya, bytecode, thread dump, sorgu planı, log)
3. **Sınır:** Hangi durumda bozulur ya da beklenenin tersini yapar?
4. **Bedel ve alternatif:** Neden başka türlü yapılmadı, ne zaman diğerini seçersin?
5. **Aktarım:** Öğrenci bunu daha önce görmediği bir durumda kullanabilir mi? Bunu bir vaka sınar.

Hız ile derinlik şöyle dengelenir: ana akış çekirdeği eksiksiz anlatır; mülakatta fark yaratan ama ilk turda şart olmayan ayrıntı kapalı "Derine in" bölümüne gider. "Derine in", ana akıştan eksik kalan zorunlu bir bilgiyi saklamak için kullanılmaz.

## 2. Kaynağı gerçekten oku

- Ücretsiz kaynakları (resmî dokümanlar, JEP, RFC, Pro Git, dev.java, hpbn.co, use-the-index-luke.com) web'den oku. Bağlantıların çoğu yol haritasının 7.3 bölümünde.
- Ücretli kitaplar için `kaynaklar/` klasörüne bak. Yoksa dur ve tam olarak hangi bölümlerin sayfaları gerektiğini söyle. Kullanıcı kitaba erişemiyorsa yol haritasındaki ücretsiz alternatifi ya da resmî dokümanı kullan ve sayfanın kaynak listesinde bunu belirt.
- Kavramı kitaptan, API ayrıntısını güncel resmî dokümandan al. Hedef sürümler yol haritasının 0.1 bölümünde. Kaynak eskiyse sayfada "eski kaynaklarda göreceksin" diye eşleştir.

## 3. Deneyleri çalıştır

- Yol haritasının o bloktaki deneylerini ve konunun yanlış anlaşılan noktalarını deneye çevir: ders başına 4–8 deney. Her çekirdek kavrama en az bir deney düşsün.
- Her deneyi repo dışında yeni bir geçici klasörde (`mktemp -d`) çalıştır. Çıktıyı sayfaya gerçek hâliyle koy; yalnızca uzun yolları ve ilgisiz satırları kısalt.
- Kullanıcının makinesinde yürümesi gereken adımları sırayla, aradaki hiçbir adımı atlamadan yaz. Sonra o adımları baştan bir kez daha, yalnızca sayfadaki komutlarla dene.
- Araç eksikse (JDK, Docker) kurmadan önce sor.

## 4. Sayfayı yaz

`sablon.html` dosyasını (bu klasörde) `dersler/<id>/index.html`, `sablon-veri.js` dosyasını `dersler/<id>/veri.js` olarak kopyala ve doldur. Ölçütler, ısınma, test ve kartlar `veri.js` içinde durur; haftalık tekrar sayfası (`tekrar.html`) ve toplu Anki dosyası bütün derslerin `veri.js` dosyalarını okur. Örnek ders: `dersler/m0-01-git-temelleri-ve-dallar/`.

- **Başlık** konunun adı değil, dersin ana fikri olsun ("Dal bir işaretçidir").
- **Üstte çalışan bir şekil ya da model** olsun: konu nasıl işliyorsa onu gösteren, mümkünse kullanıcının oynayabildiği bir şey (HashMap kovaları, thread zaman çizelgesi, B-tree araması, transaction'ların iç içe geçişi). Git konularında hazır `assets/git-grafik.js` var. Etkileşim konuya bir şey katmıyorsa düz SVG yeter.
- **Sıra:** neden var → nasıl çalışıyor → deney → ne zaman kullanılır, bedeli ne → sık hata.
- **Kendin yaz:** M0 dışında her derste 1–3 görev, `<div class="kutu gorev">`. Kullanıcı bunları kendi deneyler deposunda (iskeleti bu repoda `deneyler-iskelet/`) JUnit testi olarak yazar. Deneylerin aksine kodu sen vermezsin: amaç, dosya yolu (`src/test/java/deney/<m1_02>/...Test.java`), tahmin ya da kodun yerleri `// TODO` ile işaretli bir iskelet ve çalıştırma komutu verirsin. İskelet derlenmeli ama **kırmızı** başlamalı; görev yeşile döndürmektir. Örnek çözüm kapalı `<details>` içinde durur. Doğrulama: `deneyler-iskelet/` klasörünü `mktemp -d` içine kopyala, önce iskeleti koyup `./mvnw -q test` ile kırmızı olduğunu, sonra çözümle yeşil olduğunu gör. Görev, çekirdek kavramlardan birini sınasın ve deneylerden birinin kopyası olmasın. Yol haritasının M2 deneyi ("M1 deneylerini teste çevir") bu düzende zaten yapılmış olur; M2'de onun yerine M1 testlerini Khorikov'un ilkeleriyle yeniden yazdır.
- **"Derine in":** ders başına 2–5 tane, `<details class="derin">`. Özet değil, gerçek ayrıntı: iç yapı, sürüm farkı, sezgiye ters davranış.
- **Vakalar:** 3–5 açık uçlu durum, `<div class="kutu vaka">`. İş yerinde karşılaşılacak türden, tek kelimeyle cevaplanamayan, birden fazla kavramı birleştiren sorular. Çözüm kapalı durur ve gerekçeyi yazar. Vakadaki sayıları ve durumu gerçekten kurup doğrula.
- **Deney kutusu** her zaman "Önce tahmin et" sorusuyla başlar, çıktı ve açıklaması kapalı `<details>` içinde durur. `ders.js`, "Önce tahmin et" paragrafının altına ve her vakaya bir yazı alanı ekler; kullanıcı bir şey yazmadan çözüm açılmaz. Bunun çalışması için tahmin paragrafı deney kutusunun doğrudan çocuğu, çözüm onu izleyen ilk `<details>` (`.derin` olmayan) olsun.
- **Bilerek atladıklarım:** planda geçip derse almadığın her konu, ne zaman dönüleceğiyle birlikte.
- **Orijinalden oku:** ★★ konularda kaynağın en değerli 5–10 dakikalık bölümünü seç ve bağlantısını ver. ★★ yoksa bu kutuyu çıkar.
- **Isınma:** ilk ders dışında her derste 4–6 soru, `isinma` dizisinde. Önce `tekrar.py` çıktısındaki kırmızılar ve tekrarı gelenler; kalan yerin yaklaşık yarısı önceki bir iki dersten, yarısı en az bir hafta önceki derslerden. Takvim yoksa yalnızca son kuralı uygula. Eski testin sorusunu kopyalama: aynı kavramı yeni bir durumla sor, ezberlenen şıkkı tanımak yetmesin. Her sorunun beşinci öğesi kaynak dersin id'si. Ders sayfalarındaki `DERS({...})` verisinden ve `dersler.js`'ten hangi derste ne işlendiğini bul.
- **Test:** 8–12 soru. Tanım değil, durum ve neden-sonuç sor. Şıklar ekranda karıştırılır, ama uzunluk yine ipucu verir: çeldiriciler doğru şık kadar uzun ve makul olsun (`kontrol.py` doğru şıkkın en uzun olduğu oran %40'ı geçerse hata verir).
- **Anki:** 5–8 kart, neden-sonuç sorusu. Kartın sırası Anki'deki kimliğidir (`<id>#k<sıra>`): yayımlanmış bir derse kart eklersen sona ekle, sırayı değiştirme ve kart silme; yoksa kullanıcının Anki'sindeki geçmiş yanlış karta bağlanır. Kartlar haftalık tekrar sayfasında açık uçlu soru olarak da sorulur, o yüzden ön yüz tek başına anlaşılır olsun.
- **Ölçütler:** modülün bu derste işlenen çıkış ölçütleri, gerekirse daha küçük parçalara bölünmüş.
- Kaynakta yazan ile kendi eklediğini ayır. Kaynakta hata bulursan düzelt ve belirt.
- Formül gerekiyorsa şablondaki KaTeX satırlarını aç.

## 5. Sığlık denetimi

Sayfa bittikten sonra, yazan değil **okuyan** gözüyle bir kez daha geç. Alt ajan kullanabiliyorsan bu işi sayfayı yazmamış bir ajana ver; ona yalnızca sayfayı ve çıkış ölçütlerini göster.

1. Her çekirdek kavram için beş sorunun cevabını sayfadan göster. Bulunamayan cevap eksiktir, tamamla.
2. Kaynağın ilgili bölümüne dön: kitabın bir şekil, uyarı kutusu ya da birkaç paragraf ayırdığı hangi fikir sayfada yok? Ya ekle ya da "atladıklarım" listesine gerekçesiyle yaz. Sessizce atlama.
3. Bir mülakatçının soracağı beş "neden" ve "ya şöyle olursa" sorusu yaz, yalnızca sayfaya bakarak cevapla. Cevaplanamayanları kapat.
4. Yalnızca iddia olan cümleleri bul ("X hızlıdır", "Y tehlikelidir"). Nedeni ya da kanıtı yanında yoksa ekle veya cümleyi sil.

## 6. Kontrol et

1. `dersler.js` içindeki `DERSLER` dizisinin sonuna kaydı ekle. Kesme işareti içeren metinleri çift tırnak ya da ters tırnakla yaz; `'Commit'in'` bütün ana sayfayı bozar.
2. `python3 scripts/kontrol.py` çalıştır, hata kalmayana kadar düzelt.
3. Tarayıcı aracın varsa sayfayı 1100 ve 390 piksel genişlikte aç, konsol hatasına ve yatay taşmaya bak. Yoksa kullanıcıdan açıp bakmasını iste.
4. Testin cevap indekslerini ve her teknik iddiayı bir kez daha kaynağa karşı oku.
5. `git add` ile yalnızca bu derse ait dosyaları ekle ve `Ders ekle: <ders adı>` mesajıyla commit'le.

## 7. Bitir

`python3 scripts/tekrar.py esitle` çalıştır; yeni dersin ölçütleri takvime girsin (ilk tekrarı ertesi gün).

Kısa yaz: sayfanın yolu, tahmini süre, seçtiğin çekirdek kavramlar, planda olup ertelediğin konular ve kaynakta bulduğun sorunlar. Ders bitince Bitiş bölümündeki özeti `/tekrar` ile yapıştırmasını hatırlat.
