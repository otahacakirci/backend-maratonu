# Backend maratonu

Java ve Spring ile backend yol haritasını (`yol-haritasi.md`) günlük ders sayfalarına çeviren, herkese açık bir repo. Sayfalar derleme adımı olmadan çalışan düz HTML'dir ve GitHub Pages'te yayınlanır.

Repo sahibi son sınıf bilgisayar mühendisliği öğrencisi; Java sözdizimini biliyor, konuların çoğuyla ilk kez karşılaşıyor. Uzun kaynakları baştan sona okumaya vakti yok. Ders sayfası o okumanın yerini tutar, **deneylerin yerini tutmaz**: amaç okumayı kısaltıp zamanı deneye ve hatırlamaya kaydırmak.

Hız ve derinlik birlikte istenir. Kısaltılan şey tekrar, dolgu ve o gün gerekmeyen konulardır; **mekanizma, kanıt ve sınır durumları kısaltılmaz**. Özet çıkarma, anlat. Ayrıntısı `/ders` adımlarındaki "Derinlik standardı" bölümünde.

## Günlük iş

Kullanıcı Claude Duet'in verdiği günlük planı yapıştırır ve `/ders` der. Adımlar `.claude/skills/ders/SKILL.md` dosyasında. Ders istenip `/ders` yazılmadıysa da o adımları izle.

Tekrar ve sınama `/tekrar` ile yapılır (`.claude/skills/tekrar/SKILL.md`). Takvim `scripts/tekrar.py` ile `ilerleme/tekrar.json` içinde durur; bu klasör kullanıcının kişisel ilerlemesidir, Git'e girmez, commit'leme.

## Yapı

- `yol-haritasi.md`: müfredat. Modüllerin çıkış ölçütleri, kaynak bölümleri, ★★/★/◐/✕ işaretleri burada. Uzun dosya; yalnızca ilgili modülü oku. Değiştirme.
- `dersler.js`: ana sayfanın kaydı. Yeni ders `DERSLER` dizisinin sonuna eklenir.
- `dersler/<modül>-<sıra>-<kısa-ad>/index.html`: tek ders. Ör. `m0-02-reset-ve-maven`. Sıra modül içinde artar.
- `dersler/<id>/veri.js`: dersin ölçüt, ısınma, test ve kart verisi. Ders sayfası ve `tekrar.html` okur.
- `tekrar.html`: bütün derslerden karışık test, açık uçlu kart tekrarı ve toplu Anki dosyası.
- `assets/`: ortak tasarım (`ders.css`), test/kart/ölçüt davranışı (`ders.js`), Anki dosyası (`anki.js`), Git modeli (`git-grafik.js`).
- `deneyler-iskelet/`: kullanıcının kendi (özel) deneyler deposunun Maven iskeleti. "Kendin yaz" görevlerinin çözümleri bunun bir kopyasında çalıştırılarak doğrulanır.
- `kaynaklar/`: kullanıcının koyduğu kitap sayfaları. Git'e girmez.
- `scripts/kontrol.py`: her dersten sonra çalıştır.
- `scripts/tekrar.py`: çıkış ölçütlerinin aralıklı tekrar takvimi.
- `ilerleme/`: kullanıcının tekrar kaydı. Git'e girmez.

## Değişmez kurallar

1. **Repo herkese açık, kaynaklar telifli.** Kendi cümlelerinle, kendi örneklerinle yaz. Kitabın paragraflarını, şekillerini, kod listelerini kopyalama ya da cümle cümle çevirme. Kısa alıntı gerekiyorsa tırnak içinde ve 15 kelimeden az. `kaynaklar/` içindeki hiçbir dosyayı commit'leme.
2. **Çıktı uydurma.** Sayfadaki her komut ve kod çıktısı gerçekten çalıştırılmış olmalı. Çalıştıramadıysan sayfada "çalıştırılmadı" de.
3. **Okumadığın kaynağı okumuş gibi yazma.** Kaynağa ulaşamadıysan kullanıcıya hangi bölümü `kaynaklar/` içine koyacağını söyle.
4. **Türkçe yaz**, yerleşik teknik terimleri İngilizce bırak (commit, heap, thread, bean). Kısa cümle, "sen" dili.
5. Ortak tasarım yalnızca `assets/ders.css` içinde değişir. Derse özel stil gerekiyorsa o dersin içinde kalsın. Renk değişkenlerini kullan; koyu ve açık tema ikisi de okunmalı. Koyu yeşil ya da zeytin zemin kullanma, sade siyah/gri/beyaz kalsın.
6. Commit at, ama push'u kullanıcı istemeden yapma.
