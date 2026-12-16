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
- Kullanıcı önceki dersten kırmızı madde bildirdiyse derse o maddeyi tazeleyen kısa bir bölümle başla.
- Bir ders bir bloktur: en çok 25–30 dakika okuma (yaklaşık 2.500–3.500 kelime) ve plandaki süreyi aşmayan toplam. Plan sığmıyorsa içeriği sıkıştırma; ikiye böl ve bunu kullanıcıya söyle.
- İşarete göre derinlik: ★★ ve ★ tam anlatım ve deney, ◐ bir iki paragraf ya da tablo satırı, ✕ yalnızca "atladıklarım" listesinde.

## 2. Kaynağı gerçekten oku

- Ücretsiz kaynakları (resmî dokümanlar, JEP, RFC, Pro Git, dev.java, hpbn.co, use-the-index-luke.com) web'den oku. Bağlantıların çoğu yol haritasının 7.3 bölümünde.
- Ücretli kitaplar için `kaynaklar/` klasörüne bak. Yoksa dur ve tam olarak hangi bölümlerin sayfaları gerektiğini söyle. Kullanıcı kitaba erişemiyorsa yol haritasındaki ücretsiz alternatifi ya da resmî dokümanı kullan ve sayfanın kaynak listesinde bunu belirt.
- Kavramı kitaptan, API ayrıntısını güncel resmî dokümandan al. Hedef sürümler yol haritasının 0.1 bölümünde. Kaynak eskiyse sayfada "eski kaynaklarda göreceksin" diye eşleştir.

## 3. Deneyleri çalıştır

- Yol haritasının o bloktaki deneylerini ve konunun yanlış anlaşılan noktalarını deneye çevir: ders başına 2–5 deney.
- Her deneyi repo dışında yeni bir geçici klasörde (`mktemp -d`) çalıştır. Çıktıyı sayfaya gerçek hâliyle koy; yalnızca uzun yolları ve ilgisiz satırları kısalt.
- Kullanıcının makinesinde yürümesi gereken adımları sırayla, aradaki hiçbir adımı atlamadan yaz. Sonra o adımları baştan bir kez daha, yalnızca sayfadaki komutlarla dene.
- Araç eksikse (JDK, Docker) kurmadan önce sor.

## 4. Sayfayı yaz

`sablon.html` dosyasını (bu klasörde) `dersler/<id>/index.html` olarak kopyala ve doldur. Örnek ders: `dersler/m0-01-git-temelleri-ve-dallar/`.

- **Başlık** konunun adı değil, dersin ana fikri olsun ("Dal bir işaretçidir").
- **Üstte çalışan bir şekil ya da model** olsun: konu nasıl işliyorsa onu gösteren, mümkünse kullanıcının oynayabildiği bir şey (HashMap kovaları, thread zaman çizelgesi, B-tree araması, transaction'ların iç içe geçişi). Git konularında hazır `assets/git-grafik.js` var. Etkileşim konuya bir şey katmıyorsa düz SVG yeter.
- **Sıra:** neden var → nasıl çalışıyor → deney → ne zaman kullanılır, bedeli ne → sık hata.
- **Deney kutusu** her zaman "Önce tahmin et" sorusuyla başlar, çıktı ve açıklaması kapalı `<details>` içinde durur.
- **Bilerek atladıklarım:** planda geçip derse almadığın her konu, ne zaman dönüleceğiyle birlikte.
- **Orijinalden oku:** ★★ konularda kaynağın en değerli 5–10 dakikalık bölümünü seç ve bağlantısını ver. ★★ yoksa bu kutuyu çıkar.
- **Test:** 6–10 soru. Tanım değil, durum ve neden-sonuç sor. Doğru şıkkın yeri değişsin, en uzun şık hep doğru olmasın.
- **Anki:** 3–6 kart, neden-sonuç sorusu.
- **Ölçütler:** modülün bu derste işlenen çıkış ölçütleri, gerekirse daha küçük parçalara bölünmüş.
- Kaynakta yazan ile kendi eklediğini ayır. Kaynakta hata bulursan düzelt ve belirt.
- Formül gerekiyorsa şablondaki KaTeX satırlarını aç.

## 5. Kontrol et

1. `dersler.js` içindeki `DERSLER` dizisinin sonuna kaydı ekle.
2. `python3 scripts/kontrol.py` çalıştır, hata kalmayana kadar düzelt.
3. Tarayıcı aracın varsa sayfayı 1100 ve 390 piksel genişlikte aç, konsol hatasına ve yatay taşmaya bak. Yoksa kullanıcıdan açıp bakmasını iste.
4. Testin cevap indekslerini ve her teknik iddiayı bir kez daha kaynağa karşı oku.
5. `git add` ile yalnızca bu derse ait dosyaları ekle ve `Ders ekle: <ders adı>` mesajıyla commit'le.

## 6. Bitir

Kısa yaz: sayfanın yolu, tahmini süre, planda olup ertelediğin konular ve kaynakta bulduğun sorunlar.
