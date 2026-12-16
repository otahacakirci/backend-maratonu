# Java ve Spring ile Backend Mühendisliği Müfredatı

**Hazırlanma:** Aralık 2026 · **Başlangıç seviyesi:** Java sözdizimine hâkim, son sınıf Bilgisayar Mühendisliği öğrencisi · **Bütçe:** haftada 15 saat çekirdek + 0–5 saat esnek (proje zamanı bunun dışında)

> **Faz 1 (26 hafta):** Mezun olduğunda güçlü bir new grad backend mühendisinden beklenen teknik yetkinlikler.
> **Faz 2 (≈12 ay):** Backend sistemlerinin nasıl ve neden öyle tasarlandığını anlayan, alternatifleri tartan, karar veren ve kararını doğru uygulayan bağımsız mühendis.

---

## İçindekiler

0. [Kullanım kılavuzu](#0-kullanım-kılavuzu)
1. [Öğrenme yöntemi](#1-öğrenme-yöntemi)
2. [Büyük resim ve önkoşul zinciri](#2-büyük-resim-ve-önkoşul-zinciri)
3. [FAZ 1 — 26 haftada güçlü bir new grad](#3-faz-1--26-haftada-güçlü-bir-new-grad)
4. [FAZ 2 — Bağımsız düşünen mühendis](#4-faz-2--bağımsız-düşünen-mühendis)
5. [Bilinçli olarak dışarıda bırakılanlar](#5-bilinçli-olarak-dışarıda-bırakılanlar)
6. [Kaynaklara erişim ve satın alma önceliği](#6-kaynaklara-erişim-ve-satın-alma-önceliği)
7. [Doğrulama notları ve bağlantılar](#7-doğrulama-notları-ve-bağlantılar)

---

## 0. Kullanım kılavuzu

### 0.1 Hedef sürümler (Aralık 2026)

| Bileşen | Sürüm | Neden bu sürüm |
|---|---|---|
| Java | **JDK 25 (LTS)** | Sanal thread'lerin `synchronized` blokta platform thread'e takılması (pinning) sorununu gideren JEP 491'i ve kesinleşmiş Scoped Values'u (JEP 506) içeren ilk LTS. JDK 27 (Eylül 2026) LTS değil. Ana Java kitabı (Core Java 14. baskı) Java 25'e kadar güncel. |
| Spring | **Spring Boot 4.2.x / Spring Framework 7.1** | Boot 4.2.0, 19 Kasım 2026'da çıktı. 4.x kuşağı Jakarta EE 11, Jackson 3, JSpecify null-safety ve API versioning getirdi. |
| Veritabanı | **PostgreSQL 18** | Güncel kararlı sürüm (19, Eylül 2026'da beta'daydı). Dokümantasyonu bu müfredatta birincil kaynak. |
| Test | **JUnit 6, AssertJ, Mockito, Testcontainers** | JUnit 6 Java 17 tabanlı. Sürümleri Spring Boot yönetir. |
| Build | **Maven** | Gerekçesi M0'da. |

Kitapların bir kısmı eski sürümlerle yazılmıştır (Java Concurrency in Practice 2006, Effective Java 2018, Spring Security in Action 2. baskı Boot 3). Bu bilinçli bir seçim: kavramsal anlatımları hâlâ en iyisi. **Kural: Kavramı kitaptan, API ayrıntısını güncel resmî dokümandan al.**

### 0.2 İşaretler

| İşaret | Anlamı |
|---|---|
| ★ | **Derin oku:** Not al, deneyle doğrula, kendi cümlelerinle açıkla. |
| ★★ | **Kilit taşı:** Sonraki modüller doğrudan buna dayanıyor. Anlamadan ilerleme. |
| ◐ | **Hızlı geç:** Başlıkları ve ana fikri tara, ayrıntıyı ezberleme. |
| ↺ | **Sonraya bırak:** Hangi modülde döneceğin yazılı. |
| ✕ | **Şimdilik atla:** Gerekçesi yazılı. |

### 0.3 Zaman modeli ve haftalık ritim

- **Çekirdek 15 saat/hafta.** Faz 1 tablolarındaki saatler bu bütçeye göre hesaplandı. Her haftanın satırları toplamda 15 saat eder (26 × 15 = 390 saat).
- **Esnek 0–5 saat/hafta.** Öncelik sırası: (1) kırmızı işaretli konuların telafisi, (2) iş görüşmesine hazırlanıyorsan algoritma ve veri yapısı pratiği (desen tabanlı bir problem listesiyle, ör. NeetCode 150), (3) isteğe bağlı derinleşme. Kötü bir haftayı esnek saatle telafi et. Müfredatı kaydırmak son çare.

**Önerilen haftalık ritim:**

| Oturum | Süre | Ne yapılır |
|---|---|---|
| 1–3 | ~9 sa | Derin okuma (bölüme başlamadan önce o modülün çıkış sorularını oku) |
| 4 | ~3 sa | Deney: sonucu tahmin et → çalıştır → farkı açıkla |
| 5 | ~2 sa | Öğrenme günlüğü (notlara bakmadan açıklama) + Anki kartları |
| Hafta sonu | ~1 sa | Haftalık tekrar: eski kartlar + kırmızı maddeler |

Tablolardaki **"Günlük"** satırı 5. oturuma ve haftalık tekrara karşılık gelir.

### 0.4 Takıldığında ne yapmalı

1. Önce önkoşulu kontrol et (§2.2). Takılmaların çoğu eksik bir önceki konudan kaynaklanır.
2. Aynı konuyu modülde belirtilen **alternatif kaynaktan** oku. Kaynak değiştirmek kaçış değil, ikinci bir bakış açısıdır.
3. Bir kitabı "bitirmek için" okuma. Modülün çıkış sorularını cevaplayabiliyorsan kalan kısmı atla.

---

## 1. Öğrenme yöntemi

### 1.1 Her konu için altı adımlı döngü

1. **Soruyla başla (10 dk).** "Bu bölüm hangi problemi çözüyor? Bu olmasaydı ne olurdu?" sorularını yaz. Modülün çıkış sorularından ilgili olanları işaretle.
2. **Derin oku.** Her alt başlıktan sonra kitabı kapat ve bir cümlelik özet yaz. Yazamıyorsan tekrar oku.
3. **Tahmin et, sonra doğrula (deney).** Kodu çalıştırmadan önce çıktıyı yaz. Tahminin yanlış çıkarsa zihinsel modelinde bir boşluk var demektir. En değerli öğrenme anı budur.
4. **Kendi cümlelerinle açıkla.** Öğrenme günlüğüne notlara bakmadan en fazla bir sayfa yaz: "X nedir, neden var, alternatifi ne, bedeli ne?"
5. **Aralıklı tekrar.** Anki kartlarını tanım değil, neden-sonuç sorusu olarak yaz. Örnek: *"`@Transactional` metodu aynı sınıftan çağırınca neden transaction açılmaz?"*
6. **Haftalık tekrar.** Eski kartları çöz, kırmızı maddeleri ilgili bölüme dönerek kapat.

### 1.2 Deney nedir, neden proje değildir

**Deney**, tek bir soruyu cevaplayan, atılabilir, genellikle 20–80 satırlık bir kod parçası ya da komut dizisidir. Örnek: *"Volatile olmayan bir bayrağı başka bir thread görebilir mi?"* Deneyin amacı bir şey inşa etmek değil, bir zihinsel modeli doğrulamak ya da çürütmektir. M2'den (6. hafta) itibaren deneyleri JUnit testi olarak yaz ve tek bir "deneyler" deposunda biriktir. Bu senin kişisel kanıt arşivin olur.

### 1.3 Kaynak türlerinin görevleri

| Kaynak türü | En iyi olduğu iş | Tuzağı |
|---|---|---|
| Kitap | Tutarlı zihinsel model, "neden" sorusunun cevabı | API ayrıntıları eskiyebilir |
| Resmî doküman | Kesin davranış, güncel API | Ansiklopedik ve sırasız (bu müfredat sıralıyor) |
| Spesifikasyon (JLS, JVMS, RFC, JEP) | Son söz, tartışmayı bitirir | Öğretici değil, hedefli oku |
| Video / üniversite dersi | Genel bakış, hız | Pasif izleme yanılsaması (durdur, not al) |
| Kaynak kod + debugger | Gerçeklik kontrolü | Amaçsız gezinme (her okumayı bir soruya bağla) |
| Deney | Kalıcılık, yanılgıyı ortaya çıkarma | Projeye dönüşme |

### 1.4 Yapay zekâ asistanlarını kullanma biçimi

Asistanı cevap üretici olarak değil, **Sokratik eğitmen** olarak kullan: "Şu açıklamamdaki hatayı bul", "Bana bu konuda zorlayıcı üç soru sor", "Bu tasarımın en zayıf noktası ne?" Asistanın teknik iddialarını resmî dokümana veya spesifikasyona karşı doğrula. Bu alışkanlığın kendisi bir mühendislik becerisidir.

### 1.5 Sığ öğrenme alarmları

- Bir kavramı notlara bakmadan iki dakikada anlatamıyorsun.
- Bir hatayı "bulduğum çözümü uyguladım, düzeldi" diye kapatıyorsun ama nedenini bilmiyorsun.
- Deneyden önce tahmin yapmıyorsun.
- Bir aracı kullanabiliyorsun ama alternatifini ve bedelini söyleyemiyorsun.

Bunlardan biri iki hafta üst üste görülüyorsa hızı düşür, derinliği artır.

---

## 2. Büyük resim ve önkoşul zinciri

### 2.1 Faz 1 haritası

| Hafta | Modül | Saat | Kazandırdığı yetkinlik | Kilidini açtığı |
|---|---|---|---|---|
| 1 | M0 Araçlar | 15 | Git, Maven, debugger, terminal akıcılığı | Tüm deneyler |
| 2–5 | M1 Java dili | 60 | Nesne modeli, generics, koleksiyonlar, reflection, proxy | M3, M4, M6 |
| 6 | M2 Test temelleri | 15 | Değerli birim testi yazma felsefesi | Sonraki tüm deneyler test olarak |
| 7–8 | M3 JVM çalışma zamanı | 30 | Class loading, bytecode, GC, JIT, teşhis araçları | M4, M9 |
| 9–11 | M4 Eşzamanlılık | 45 | Thread safety, Java Memory Model, havuzlar, virtual thread'ler | M5, M6, M7 |
| 12–13 | M5 Ağ, HTTP, API tasarımı | 30 | TCP/TLS/HTTP semantiği, REST tasarımı, sunucu thread modeli | M6 |
| 14 | **Kontrol noktası A** | 15 | Boşlukları kapatma, bütünleştirme | — |
| 15–18 | M6 Spring Core, Boot, MVC | 60 | IoC, AOP/proxy, auto-configuration, istek yaşam döngüsü | M7, M8, M9 |
| 19–22 | M7 Veri ve transaction'lar | 60 | Index, izolasyon, MVCC, JPA/Hibernate, Spring transaction'ları | M8, Faz 2 |
| 23 | M8 Test stratejisi | 15 | Entegrasyon testi, Testcontainers, test slice'ları | — |
| 24–25 | M9 Güvenlik ve production | 30 | Spring Security, OWASP, container, gözlemlenebilirlik | Faz 2 |
| 26 | **Kontrol noktası B (final)** | 15 | Uçtan uca anlatım, yetkinlik değerlendirmesi | Faz 2 |

### 2.2 Önkoşul zinciri: neden bu sıra?

```
M0 Araçlar
   │
   ▼
M1 Java dili ─────────────► M2 Test temelleri (bundan sonra her deney bir test)
   │  reflection, annotation, dinamik proxy
   ▼
M3 JVM ──► M4 Eşzamanlılık ──► M5 Ağ / HTTP / API
                  │                    │
                  │  thread havuzları   │  istek-thread modeli, idempotency
                  ▼                    ▼
             M6 Spring Core / Boot / MVC  ◄── (Spring'in "sihri" = M1'deki proxy + reflection)
                  │
                  ▼
             M7 Veri ve transaction'lar ──► M8 Test stratejisi
                  │
                  ▼
             M9 Güvenlik + production'a hazırlık
```

- **Reflection, annotation'lar ve dinamik proxy'ler (M1) → Spring (M6).** Spring'in IoC'si ve AOP'si bu üç mekanizmanın büyük ölçekte uygulanmasıdır. Bunları önce saf Java'da görürsen Spring'i sihir değil mühendislik olarak okursun.
- **Thread havuzları ve happens-before (M4) → Tomcat, HikariCP, virtual thread'ler (M5–M7).** Bir web isteğinin hangi thread'de koştuğunu, havuz boyutunun neden önemli olduğunu ve transaction izolasyonunu bu temel olmadan anlayamazsın.
- **HTTP semantiği (M5) → Controller tasarımı ve iyimser kilitleme (M6–M7).** Idempotency, ETag/If-Match ve status kodları doğrudan API ve veri tutarlılığı kararlarına dönüşür.
- **Spring web bilgisi (M6) → Spring Security (M9).** Spring Security özünde bir servlet filtre zinciridir.
- **Test felsefesi erkenden (M2).** Neyin test edilmeye değer olduğunu bilmek tasarımı biçimlendirir. Veritabanı ve Spring gerektiren entegrasyon testleri ise M8'e kadar bekler.

---

## 3. FAZ 1 — 26 haftada güçlü bir new grad

### M0 — Hafta 1: Mühendislik çalışma ortamı (15 sa)

**Amaç:** Sonraki 25 haftanın tüm deneylerinde kullanacağın araçlarla akıcı çalışmak.

**Neden Maven?** Spring Initializr ikisini de destekliyor. Ancak Maven'ın sabit yaşam döngüsü ve bildirimsel POM'u, bağımlılık çözümlemesini öğrenmek için daha sade bir zihinsel model sunar. Gradle'ı işin gerektirdiği gün birkaç günde öğrenirsin. Karşılaştırma için Well-Grounded Java Developer 2. baskı, Böl. 11 ◐.

| Konu | Kaynak ve bölüm | Saat |
|---|---|---|
| Git'in zihinsel modeli | **Pro Git, 2. baskı** (ücretsiz): Böl. 2 *Git Basics* ★, Böl. 3 *Git Branching* ★ (rebase dahil), 7.7 *Reset Demystified* ★★, 10.1–10.3 *Git Internals* ◐. Böl. 4–6, 8–9 ✕ (sunucu kurulumu ve platform arayüzleri iş başında öğrenilir) | 4 |
| Maven | **maven.apache.org kılavuzları:** *Introduction to the Build Lifecycle* ★, *Introduction to the POM* ★, *Introduction to the Dependency Mechanism* ★ (scope'lar, geçişli bağımlılık, `dependencyManagement`/BOM). Plugin yazmak ✕ | 3 |
| Debugger | **IntelliJ IDEA dokümantasyonu**, "Debug code" bölümü ★ + **Troubleshooting Java, 2. baskı (Spilcă, 2025)** Part 1'in debugger anlatan bölümleri ◐ | 4 |
| Terminal | **MIT "The Missing Semester"** (ücretsiz): *Shell*, *Shell Tools and Scripting*, *Command-line Environment* dersleri ◐. Vim ve veri işleme dersleri ✕ | 2.5 |
| Deney + günlük | Bilerek merge conflict üret ve çöz. `rebase -i` olmadan geçmişi düzenlemek için `reset --soft` kullan. `mvn dependency:tree` çıktısında bir sürüm çatışması bul. | 1.5 |

**Çıkış ölçütleri**
- [ ] Git'in üç ağacını (HEAD, index, working tree) ve `reset --soft/--mixed/--hard` farkını çizerek anlatabiliyorum.
- [ ] Rebase'in commit'lere ne yaptığını ve paylaşılan bir dalda neden tehlikeli olduğunu açıklayabiliyorum.
- [ ] Maven'da `compile`, `provided`, `runtime`, `test` scope'larının farkını ve "en yakın tanım kazanır" (nearest wins) kuralını biliyorum.
- [ ] Koşullu breakpoint, *evaluate expression* ve stack frame'ler arası gezinmeyi kullanabiliyorum.

---

### M1 — Hafta 2–5: Java dilini derinlemesine anlamak (60 sa)

**Amaç:** Sözdiziminden çalışma mantığına geçmek. Değer semantiği, nesne sözleşmeleri, generics'in derleme zamanı doğası, koleksiyonların iç yapısı, reflection ve dinamik proxy'ler.

**Ana kaynak:** *Core Java, Vol. I: Fundamentals*, 14. baskı (Horstmann, Kasım/Aralık 2025, Java 25'e kadar güncel). **Eşlikçi:** *Effective Java*, 3. baskı (Bloch, 2018). 4. baskı yok. Kapsamı Java 9'da kalıyor ama maddelerin neredeyse tamamı geçerli. Modern özellikleri Core Java'dan al. **Ücretsiz alternatif:** dev.java öğreticileri + kesin davranış için Java Language Specification (JLS).

#### Hafta 2 — Nesne modeli, `Object` sözleşmeleri, reflection

| Kaynak | Bölüm | İşaret | Saat |
|---|---|---|---|
| Core Java I | Böl. 3: Sözdizimini bildiğin için yalnızca String'ler, sayısal tip dönüşümleri ve switch ile ilgili alt bölümleri tara | ◐ | 1 |
| Core Java I | Böl. 4: 4.5 *Method Parameters* ★★ (Java'da yalnızca değerle geçiş), 4.6 *Object Construction*, 4.7 *Records*, 4.8 *Packages*, 4.9 *JAR Files*, 4.11 *Class Design Hints*. 4.10 ✕ | ★ | 3.5 |
| Core Java I | Böl. 5: 5.1–5.2 (*Object*: equals/hashCode/toString), 5.4 *Wrappers and Autoboxing*, 5.6–5.9 (abstract, enum, sealed, pattern matching), 5.10 *Reflection* ★★, 5.11. 5.3 ve 5.5 ◐ | ★ | 4 |
| Effective Java | Böl. 2 (Madde 1–9), Böl. 3 (Madde 10–14) | ★ | 3.5 |
| Deney | `equals`'ı override edip `hashCode`'u unut ve `HashSet` davranışını gözle. `Integer` için `==` ile 127'yi ve 128'i karşılaştır. Reflection ile annotation taşıyan metotları listele, private bir metodu çağır. | — | 2 |
| Günlük | | | 1 |

#### Hafta 3 — Arayüzler, lambda'lar, dinamik proxy'ler, istisnalar

| Kaynak | Bölüm | İşaret | Saat |
|---|---|---|---|
| Core Java I | Böl. 6: 6.1 *Interfaces*, 6.2 *Lambda Expressions* ★. 6.3 *Inner Classes* ◐ (yakalanan değişkenler ve anonim sınıflar yeterli). 6.4 *Service Loaders* ◐. **6.5 *Proxies* ★★** | ★ | 4 |
| Core Java I | Böl. 7: 7.1–7.3 ★. 7.4 *Assertions* ✕. 7.5 *Logging* ◐ (pratikte SLF4J + Logback kullanılır, kavramı al). 7.6 ◐ | ★ | 2.5 |
| Effective Java | Böl. 4 (Madde 15–25), Böl. 10 (Madde 69–77) | ★ | 4 |
| Deney | (a) JDK dinamik proxy ile her metot çağrısının süresini ölçen bir `InvocationHandler`. (b) 40–60 satırlık "mini container": kendi annotation'ınla işaretlenmiş sınıfları bulup constructor'larından nesne üreten kod. | — | 3 |
| Günlük | | | 1.5 |

> **Neden proxy'ler ★★?** Spring'in `@Transactional`, `@Async`, `@Cacheable` ve `@Retryable` gibi özellikleri, bir proxy'nin metot çağrısını yakalamasıyla çalışır. M6'daki "self-invocation" tuzağını ancak bunu bilerek anlarsın.

#### Hafta 4 — Generics, koleksiyonlar ve kaynak kod okuma

| Kaynak | Bölüm | İşaret | Saat |
|---|---|---|---|
| Core Java I | Böl. 8 tamamı. **8.2 *Generic Code and the Virtual Machine* ★★** (type erasure, bridge metotlar), 8.4 *Wildcard Types* ★, 8.6 ◐ | ★ | 3.5 |
| Core Java I | Böl. 9: 9.1–9.6 ★. 9.7 *Legacy Collections* ✕ | ★ | 3.5 |
| Effective Java | Böl. 5 (Madde 26–33) | ★ | 2.5 |
| JDK kaynak kodu | IDE'de `HashMap.putVal`/`resize`/`treeifyBin`, `ArrayList.grow`. `ConcurrentHashMap`'e kısa bir bakış | ◐ | 2.5 |
| Deney | `List<String>` ve `List<Integer>` için `getClass()` karşılaştırması. Kötü `hashCode`'lu anahtarla `HashMap` performansı. `ConcurrentModificationException` üret ve neden fail-fast tasarlandığını açıkla. | — | 2 |
| Günlük | | | 1 |

#### Hafta 5 — Stream'ler, annotation'lar, modern dil özellikleri

| Kaynak | Bölüm | İşaret | Saat |
|---|---|---|---|
| Core Java II, 14. baskı | Böl. 1 *Streams* (Java 25 gatherers dahil). Kitap yoksa dev.java *The Stream API* öğreticileri | ★ | 4 |
| Effective Java | Böl. 7 (Madde 42–48). Özellikle Madde 45 (stream'leri ölçülü kullan) ve 48 (paralel stream'lerde dikkat) | ★ | 2 |
| Core Java I | Böl. 11: 11.1–11.4 ★ (runtime annotation işleme = Spring'in temeli). 11.5 ◐ (Lombok ve MapStruct gibi araçların derleme zamanında böyle çalıştığını bilmen yeter). 11.6 ↺ M3 | ★ | 2 |
| Effective Java | Böl. 6 (Madde 34–41), Böl. 8 (49–56), Böl. 9 (57–68): hızlı ama eksiksiz | ◐/★ | 4 |
| Core Java I | Böl. 12 *Modules* ✕. Yalnızca 12.7 *Modules and Reflective Access* ◐ (`InaccessibleObjectException` ve `--add-opens` hatalarını tanımak için) | ✕/◐ | 0.5 |
| Deney + günlük | `peek` ile stream'in tembelliğini gözle. Paralel stream'in ortak `ForkJoinPool`'u kullandığını gör. Sealed hiyerarşi + switch pattern ile derleyicinin eksik durumu yakaladığını doğrula. | — | 2.5 |

**M1'de atlananlar ve nedenleri**
- Core Java Böl. 1–2 ◐: Tarihçe ve kurulum.
- Effective Java Böl. 12 *Serialization* ✕: Java'nın yerleşik serileştirmesi hem eski hem güvenlik riski. Pratikte JSON/Jackson kullanılır. Madde 85'in özünü (alternatifleri tercih et) bilmen yeterli.
- Core Java Böl. 10 → M4'te okunacak.

**Çıkış ölçütleri**
- [ ] Java'da neden "referansla geçiş" olmadığını, bir parametrenin alanını değiştirmekle referansını yeniden atamak arasındaki farkla açıklayabiliyorum.
- [ ] `equals`/`hashCode` sözleşmesi bozulursa `HashMap`'te ne olacağını ve bir record'un bu sözleşmeyi nasıl ürettiğini biliyorum.
- [ ] Type erasure'ın reflection'a, Jackson'a ve Spring'e etkisini (ör. `TypeReference`, `ResolvableType`) anlatabiliyorum.
- [ ] PECS kuralını bir örnekle açıklayabiliyorum.
- [ ] JDK dinamik proxy'nin nasıl çalıştığını ve neden yalnızca interface'leri proxy'leyebildiğini biliyorum (CGLIB'e köprü).
- [ ] Checked/unchecked tartışmasını ve Spring'in neden unchecked bir `DataAccessException` hiyerarşisi kullandığını yorumlayabiliyorum.
- [ ] `HashMap`'in `put` ve `resize` davranışını, kapasitenin neden ikinin kuvveti olduğunu anlatabiliyorum.
- [ ] Stream'lerin tembel olmasının anlamını ve paralel stream'i ne zaman kullanmayacağımı biliyorum.
- [ ] Annotation retention policy'lerini ve runtime'da annotation'ın nasıl okunduğunu açıklayabiliyorum.

---

### M2 — Hafta 6: Test temelleri (15 sa)

**Amaç:** "Ne test edilmeli, nasıl test edilmeli ve hangi test zarar verir?" sorularına ilkeli cevap verebilmek. **Neden şimdi:** Bundan sonraki her deneyi test olarak yazacaksın. Test felsefesi tasarımı da biçimlendirir. Entegrasyon testi kısmı veritabanı ve Spring gerektirdiği için M8'e bırakıldı.

| Kaynak | Bölüm | Saat |
|---|---|---|
| **Unit Testing Principles, Practices, and Patterns** (Khorikov, 2020) | Part 1: Böl. 1 *The goal of unit testing*, 2 *What is a unit test?*, 3 *The anatomy of a unit test* ★ | 3.5 |
| Khorikov | Part 2: Böl. 4 (iyi testin dört sütunu), 5 (mock'lar ve test kırılganlığı), 6 (test stilleri), 7 (değerli testlere doğru refactoring) ★★ | 5.5 |
| **JUnit 6 User Guide** | *Writing Tests*: annotation'lar, assertion'lar, assumption'lar, display name'ler, nested testler, test instance yaşam döngüsü, parameterized testler ★. Extension model ✕ (↺ Faz 2) | 2 |
| AssertJ + Mockito | AssertJ core assertions ◐. Mockito Javadoc ana sayfası (mock, stub, verify, `ArgumentCaptor`) ★ | 1.5 |
| Deney | M1 deneylerini teste çevir. Bir sınıfı önce mock ağırlıklı, sonra çıktı tabanlı test et ve refactoring'e dayanıklılığı karşılaştır. | 2.5 |

> Khorikov'un örnekleri C# ile yazılmış. Kavramlar dilden bağımsız ve kitap bu alandaki en net ilke anlatımı. Java karşılığı için alternatif: Well-Grounded Java Developer 2. baskı, Böl. 13 *Testing fundamentals* ◐.

**Çıkış ölçütleri**
- [ ] Klasik (Detroit) ve London okulu arasındaki farkı ve her birinin bedelini anlatabiliyorum.
- [ ] Gözlemlenebilir davranış ile implementasyon ayrıntısını ayırt edebiliyor, ikincisini test etmenin neden kırılganlık yarattığını biliyorum.
- [ ] Mock ve stub farkını, mock'un nerede meşru olduğunu (süreç dışı, yönetilmeyen bağımlılıklar) açıklayabiliyorum.
- [ ] Parameterized test yazabiliyorum.

---

### M3 — Hafta 7–8: JVM çalışma zamanı (30 sa)

**Amaç:** Kodun nasıl yüklendiğini, nasıl derlenip çalıştırıldığını, belleğin nasıl yönetildiğini anlamak ve sorunları araçlarla teşhis edebilmek.

#### Hafta 7 — Class loading, bytecode, JIT

| Kaynak | Bölüm | Saat |
|---|---|---|
| **The Well-Grounded Java Developer**, 2. baskı (Evans, Clark, Verburg, 2022) | Böl. 4 *Class files and bytecode* ★★ (loading ve linking, class loader'lar, `javap`, bytecode) | 3 |
| **JVM Specification (Java SE 25)** | §2.5 *Run-Time Data Areas*, §2.6 *Frames* ◐ | 1.5 |
| Well-Grounded Java Developer | Böl. 7 *Understanding Java performance* ★: JIT ve GC'ye giriş (GC kısmı hafta 8'de derinleşiyor) | 3 |
| Core Java I | 11.6 *Bytecode Engineering* ◐ | 0.5 |
| Deney | `javap -c -v` ile bir lambda (invokedynamic), string birleştirme, String üzerinde switch ve try-with-resources'un derlenmiş hâli. `-verbose:class` ile yükleme sırası. `-XX:+PrintCompilation` ile JIT'i izleme. | 4 |
| Günlük + önceki modüllerin kartları | | 3 |

#### Hafta 8 — Bellek, GC ve teşhis

| Kaynak | Bölüm | Saat |
|---|---|---|
| **Optimizing Cloud Native Java**, 2. baskı (Evans & Gough, 2024) | Böl. 4 *Understanding Garbage Collection* ★ (mark & sweep, GC kökleri, tahsis, zayıf kuşak hipotezi) | 3 |
| **Oracle HotSpot GC Tuning Guide (JDK 25)** | *Introduction*, *Ergonomics*, *Garbage Collector Implementation*, *Available Collectors* ★. G1 bölümü ★. ZGC bölümü ◐ | 2.5 |
| **Troubleshooting Java**, 2. baskı | Böl. 5–6 (profiling ile kaynak tüketimi ve gizli sorunlar), 9 (bellek profiling), 10 (heap dump), 11 (GC log'ları) ★ | 6 |
| Deney | Bilerek bir bellek sızıntısı (static `Map`) üret. JFR kaydı al ve JDK Mission Control ile incele. Heap dump'ta dominator tree'yi oku. GC log'undaki duraklama sürelerini yorumla. | 2.5 |
| Günlük | | 1 |

**M3'te atlananlar**
- GC ayar bayraklarına derin dalış ✕: Varsayılan G1 ve doğru heap boyutu new grad için yeterli. Ayar yapmak ölçüm gerektirir (↺ Faz 2.3).
- Shenandoah ✕. Valhalla, Leyden, Vector API ve FFM ✕: Önizleme, inkübatör ya da niş.
- Well-Grounded Java Developer Part 3 (Kotlin, Clojure) ✕. Kendi class loader'ını yazmak ◐.

**Çıkış ölçütleri**
- [ ] JVM bellek alanlarını (heap, metaspace, thread stack'leri, code cache) çizebiliyorum.
- [ ] Bir nesnenin ne zaman "çöp" olduğunu GC köklerinden erişilebilirlikle açıklayabiliyorum.
- [ ] Kuşak hipotezini, stop-the-world duraklamasını ve G1 ile ZGC'nin temel farkını anlatabiliyorum.
- [ ] Heap dump'tan bir sızıntının kaynağını bulabiliyorum. Bir GC log satırını okuyabiliyorum.
- [ ] Kademeli JIT derlemeyi ve naif mikro-benchmark'ların neden yanılttığını açıklayabiliyorum (JMH'ye köprü).

---

### M4 — Hafta 9–11: Eşzamanlılık (45 sa)

**Amaç:** Thread safety'yi tanımlayabilmek, Java Memory Model ile görünürlük hatalarını açıklayabilmek, havuzları gerekçeli boyutlandırabilmek ve virtual thread'lerin neyi çözüp neyi çözmediğini bilmek. Bu modül M6 ve M7'nin (sunucu thread modeli, bağlantı havuzları, transaction'lar) temelidir.

**Ana kaynak:** *Java Concurrency in Practice* (Goetz vd., 2006). Kavramsal olarak hâlâ rakipsiz. **Modern API:** Core Java I Böl. 10. **Virtual thread'ler:** OpenJDK JEP metinleri.

#### Hafta 9 — Thread safety'nin temelleri

| Kaynak | Bölüm | Saat |
|---|---|---|
| **JCiP** | Böl. 1 ◐. Böl. 2 *Thread Safety* ★★. Böl. 3 *Sharing Objects* ★★ (görünürlük, yayımlama, confinement, değişmezlik, güvenli yayımlama). Böl. 4 *Composing Objects* ★ (4.4–4.5 ◐) | 6 |
| Core Java I | 10.1–10.5 (thread'ler, durumlar, özellikler, görev koordinasyonu, senkronizasyon) ★. JCiP kavramlarını modern API ile eşleştir | 4 |
| Deney | (a) Korumasız sayaçla yarış durumu. `synchronized`, `AtomicInteger` ve `LongAdder` ile düzelt, kaba ölçüm yap ve bu ölçümün neden kaba olduğunu not et. (b) Volatile olmayan bayrakla görünürlük hatası. | 3 |
| Günlük | | 2 |

#### Hafta 10 — Yapı taşları ve görev yürütme

| Kaynak | Bölüm | Saat |
|---|---|---|
| JCiP | Böl. 5 *Building Blocks* ★. Böl. 6 *Task Execution* ★. Böl. 7 *Cancellation and Shutdown* ★★ (interruption protokolü). Böl. 8 *Applying Thread Pools* ★★ (boyutlandırma, doygunluk politikaları: Tomcat ve HikariCP'nin mantığı) | 7 |
| Core Java I | 10.6 *Thread-Safe Collections*, 10.7 *Asynchronous Computations* (`CompletableFuture`) ★ | 2.5 |
| Effective Java | Böl. 11 (Madde 78–84) ★ | 2 |
| Deney | Sınırlı kuyruklu bir `ThreadPoolExecutor`'ı doyur ve rejection politikalarını gözle. Interrupt'a doğru yanıt veren ve vermeyen iki görev yaz. | 2.5 |
| Günlük | | 1 |

#### Hafta 11 — Canlılık, bellek modeli ve virtual thread'ler

| Kaynak | Bölüm | Saat |
|---|---|---|
| JCiP | Böl. 10 *Avoiding Liveness Hazards* ★. **Böl. 16 *The Java Memory Model* ★★** (happens-before). 11.1–11.2 (Amdahl yasası) ★. Böl. 13 *Explicit Locks* ◐. Böl. 15 *Atomic Variables* ◐ (CAS fikri) | 5 |
| OpenJDK JEP'leri | **JEP 444 Virtual Threads** ★★ (motivasyon, neden havuzlanmaz, pinning). JEP 491 ◐ (Java 24'ten beri `synchronized` pinning yapmıyor). JEP 506 Scoped Values ◐ | 2.5 |
| Troubleshooting Java, 2. baskı | Böl. 7 (kilitleri inceleme), Böl. 8 (thread dump ile deadlock) ★ | 2.5 |
| Deney | Bir deadlock üret ve `jcmd <pid> Thread.print` ile bul. 10.000 bloklayan görevi sabit havuzla ve `newVirtualThreadPerTaskExecutor` ile çalıştır, süreyi ve thread sayısını karşılaştır. | 3 |
| Günlük | | 2 |

**M4'te atlananlar**
- JCiP Böl. 9 (GUI) ✕. Böl. 12 *Testing Concurrent Programs* ↺ Faz 2.3. Böl. 14 *Building Custom Synchronizers* (AQS) ↺ Faz 2'de isteğe bağlı.
- Structured Concurrency ✕: JDK 27'de hâlâ yedinci önizlemede. Kesinleştiğinde öğren.
- Reaktif programlama ✕ (gerekçe §5'te). JCiP'i kafa karıştırıcı bulursan ikinci açıklama: Well-Grounded Java Developer Böl. 5–6 ◐.

**Çıkış ölçütleri**
- [ ] Thread safety'yi tanımlayabiliyor, "atomiklik" ile "görünürlük" problemlerini ayırt edebiliyorum.
- [ ] Happens-before ilişkisini ve `volatile`'ın neden atomiklik sağlamadığını açıklayabiliyorum.
- [ ] IO ağırlıklı ve CPU ağırlıklı işler için havuz boyutlandırma mantığını gerekçelendirebiliyorum.
- [ ] Interruption protokolünü ve `InterruptedException`'ı yutmanın neden hata olduğunu biliyorum.
- [ ] Virtual thread'lerin ne zaman fayda sağladığını (bloklayan IO), ne zaman sağlamadığını (CPU ağırlıklı iş), neden havuzlanmadığını ve küçük bir bağlantı havuzuyla birlikte darboğazın nereye kaydığını anlatabiliyorum.
- [ ] Bir thread dump'tan deadlock'u okuyabiliyorum.

---

### M5 — Hafta 12–13: Ağ, HTTP ve API tasarımı (30 sa)

**Amaç:** `curl https://api…` komutundan cevaba kadar olan yolu (DNS, TCP, TLS, HTTP) açıklayabilmek, HTTP semantiğine dayanarak API kararları verebilmek ve sunucunun istekleri thread'lere nasıl dağıttığını bilmek.

#### Hafta 12 — Ağ ve HTTP semantiği

| Kaynak | Bölüm | Saat |
|---|---|---|
| **High Performance Browser Networking** (Grigorik, ücretsiz: hpbn.co) | Böl. 1 *Primer on Latency and Bandwidth* ★, Böl. 2 *Building Blocks of TCP* ★, Böl. 4 *Transport Layer Security* ★. Böl. 3 (UDP) ◐. Böl. 5–8 (kablosuz) ✕ | 4 |
| HPBN | Böl. 9 *Brief History of HTTP* ◐. Böl. 11 *HTTP/1.X* ★. Böl. 12 *HTTP/2* ★. Böl. 10 ve 13–18 ✕ (tarayıcı ve ön yüz performansı) | 3.5 |
| **MDN Web Docs: HTTP** | HTTP'ye genel bakış, HTTP mesajları, HTTP caching, conditional requests, CORS, cookies ★ | 3 |
| **RFC 9110 (HTTP Semantics)** | §9.2.1 *Safe Methods*, §9.2.2 *Idempotent Methods* ★. §15 *Status Codes* ◐. §8.8 validator'lar (ETag) ◐ | 2 |
| Deney | `curl -v` ve `openssl s_client` ile TLS el sıkışmasını, `tcpdump` veya Wireshark ile TCP üçlü el sıkışmasını gözle. | 2.5 |

> **HTTP/3 ve QUIC ✕ şimdilik:** HPBN 2013 tarihli ve HTTP/3'ü kapsamıyor. HTTP/3 uygulama kodunu nadiren etkiler. Faz 2'de isteğe bağlı.

#### Hafta 13 — Sunucu thread modeli ve API tasarımı

| Kaynak | Bölüm | Saat |
|---|---|---|
| **Apache Tomcat 11 dokümantasyonu** | HTTP Connector yapılandırması: `maxThreads`, `acceptCount`, `maxConnections`, `connectionTimeout` ◐. M4'teki havuz bilgisini sunucuya bağla | 1.5 |
| **Zalando RESTful API Guidelines** (ücretsiz) | Kaynak adlandırma ve URL'ler, HTTP istekleri ve status kodları, pagination, uyumluluk (compatibility) ve versiyonlama, idempotency kuralları ★ | 4 |
| **RFC 9457 Problem Details** | ◐ (Spring'in `ProblemDetail` desteğinin dayandığı standart) | 0.5 |
| Cloudflare Learning Center | DNS ve TLS makaleleri ◐ (12. haftadaki boşlukları kapatmak için) | 1.5 |
| Kâğıt üstü API tasarım alıştırması | Küçük bir alan (ör. kütüphane ödünç alma) için 1–2 sayfalık uç nokta tasarımı: kaynaklar, metotlar, status kodları, hata gövdeleri, pagination, idempotency. Her kararın yanına dayanağını (RFC maddesi veya kılavuz kuralı) yaz. | 3.5 |
| Günlük + tekrar | | 4 |

**M5'te atlananlar**
- HATEOAS ✕: Kavramını bil, endüstride kullanımı sınırlı.
- GraphQL ✕. WebSocket ✕.
- gRPC ↺ Faz 2.2 ve 2.4: Servisler arası iletişim tartışmasında ele alınacak. Spring Boot 4.1 gRPC için otomatik yapılandırma getirdi.

**Çıkış ölçütleri**
- [ ] Bir HTTPS isteğinin DNS'ten cevaba kadar olan adımlarını ve her adımın gecikme maliyetini anlatabiliyorum.
- [ ] Gecikme ile bant genişliği farkını, keep-alive ve bağlantı havuzlamanın neden önemli olduğunu biliyorum (HTTP istemcileri ve DB havuzlarına köprü).
- [ ] Safe ve idempotent kavramlarını ayırt edebiliyorum. 400, 409, 412 ve 422 arasında gerekçeli seçim yapabiliyorum.
- [ ] ETag ve `If-Match` ile HTTP üzerinden iyimser eşzamanlılık kontrolünü açıklayabiliyorum.
- [ ] Tomcat `maxThreads` dolduğunda ne olduğunu, `acceptCount`'un rolünü anlatabiliyorum.

---

### Hafta 14 — Kontrol noktası A (15 sa)

| Etkinlik | Saat |
|---|---|
| M0–M5'in tüm çıkış sorularını notsuz cevapla, her birini kırmızı/sarı/yeşil işaretle | 3 |
| Yalnızca kırmızı maddelerin kaynaklarına dön | 6 |
| Bütünleştirici yazı (3–4 sayfa): *"Bir Java sunucusunda bir HTTP isteği hangi thread'de, hangi bellek alanlarını kullanarak, hangi eşzamanlılık garantileriyle işlenir?"* | 4 |
| Anki destesini temizle, M6–M9 için takvimi gözden geçir | 2 |

**Karar kuralı:** Kırmızı oranı %30'un üzerindeyse sonraki iki haftanın esnek saatlerini telafiye ayır. Yine de yetmezse M6'yı bir hafta kaydır ve 26. haftadaki final tekrarını kısalt.

---

### M6 — Hafta 15–18: Spring Framework ve Spring Boot'un iç işleyişi (60 sa)

**Amaç:** Spring'i annotation ezberi olarak değil, IoC container + proxy tabanlı AOP + koşullu yapılandırma olarak anlamak. Bir isteğin DispatcherServlet içindeki yolculuğunu takip edebilmek.

**Kaynak notu:** *Spring Start Here*'ın 2. baskısı (Spilcă) Spring 7'yi kapsıyor. Manning'de erken erişimde (MEAP) tüm bölümleri hazır ve basılı hâli Aralık 2026 sonu / 2027 başında bekleniyor. Erişemiyorsan 1. baskı (2021) container, bağımlılık enjeksiyonu ve AOP kavramları için hâlâ geçerli, ancak API ayrıntıları eski (ör. `RestTemplate` yerine artık `RestClient`). Aşağıda bölüm numaraları **1. baskıya** göre verildi. 2. baskıda karşılık gelen bölümleri içindekiler tablosundan eşle. *Spring in Action* 6. baskı Spring 5.3 / Boot 2.4'e dayandığı için ✕.

**Ana referans:** Spring Framework Reference 7.1 ve Spring Boot Reference 4.2 (bölüm adları güncel dokümantasyondan doğrulandı). **Video/lab alternatifi:** Spring Academy'nin *Spring Framework Essentials* ve *Spring Boot* kursları. Pro içerik 2024'ten beri eğitim e-postasıyla ücretsizdi. Güncel erişim koşulunu ve kursların hangi Boot sürümüne göre hazırlandığını kontrol et.

#### Hafta 15 — IoC container: Spring'in kalbi

| Kaynak | Bölüm | Saat |
|---|---|---|
| Spring Start Here | Container bölümleri: bean tanımlama, wiring, soyutlamalar, scope ve yaşam döngüsü (1. baskıda Böl. 2–5) ★ | 4 |
| **Spring Framework Ref → The IoC Container** | ★: *Introduction*, *Container Overview*, *Bean Overview*, *Dependencies*, *Bean Scopes*, *Customizing the Nature of a Bean*, **Container Extension Points ★★**, *Annotation-based Container Configuration*, *Classpath Scanning and Managed Components*, *Java-based Container Configuration*, *Environment Abstraction*. ◐: *Additional Capabilities of the ApplicationContext*, *The BeanFactory API*. ✕: *Bean Definition Inheritance* (XML dönemi), *JSR-330*, *LoadTimeWeaver* | 6 |
| Deney | Her bean oluşumunu loglayan bir `BeanPostProcessor`. `@Configuration(proxyBeanMethods = true/false)` farkını gözle. Döngüsel bağımlılık hatası üret ve constructor injection'ın bunu neden erken yakaladığını açıkla. | 3 |
| Günlük | | 2 |

#### Hafta 16 — AOP, proxy mekaniği ve Spring Boot'un "sihri"

| Kaynak | Bölüm | Saat |
|---|---|---|
| Spring Start Here | AOP bölümü (1. baskıda Böl. 6) ★ | 1.5 |
| **Spring Framework Ref → AOP** | *AOP Concepts*, *Spring AOP Capabilities and Goals*, *AOP Proxies*, **Proxying Mechanisms ★★** (JDK ve CGLIB, self-invocation). *@AspectJ support* ◐. Şema tabanlı AOP ✕ | 3 |
| **Spring Boot Ref** | *Developing with Spring Boot → Auto-configuration* ★. *Core Features*: *SpringApplication* ★, **Externalized Configuration ★★** (property kaynaklarının öncelik sırası), *Profiles* ★, *Logging* ◐ | 4 |
| Spring Boot Ref | *Core Features → Creating Your Own Auto-configuration* ★ (`@Conditional…` koşulları, auto-config kaydı) | 1.5 |
| Deney | `@ConditionalOnMissingBean` kullanan küçük bir auto-configuration yaz. `--debug` ile conditions evaluation report'u oku. Kendi aspect'inle self-invocation tuzağını üret. | 3 |
| Günlük | | 2 |

#### Hafta 17 — Spring MVC: bir isteğin yolculuğu

| Kaynak | Bölüm | Saat |
|---|---|---|
| Spring Start Here | Spring Boot ve MVC, REST servisleri (1. baskıda Böl. 7, 8, 10) ★. Web scope'ları (Böl. 9) ◐ | 3 |
| **Spring Framework Ref → Web on Servlet Stack → Spring Web MVC** | *DispatcherServlet* ★★, *Annotated Controllers* (mapping, handler metotları, `@ControllerAdvice` ve istisnalar) ★, *Error Responses* (`ProblemDetail`) ★, *Filters* ◐, *CORS* ◐, *HTTP Caching* ◐. *Functional Endpoints* ✕, *View Technologies* ✕ | 5 |
| Validation ve JSON | Spring Boot Ref → *IO → Validation* ◐. *Core Features → JSON* ◐ (Boot 4'te Jackson 3). Spring Framework Ref → *Validation, Data Binding, and Type Conversion* ◐ | 2 |
| Deney ★★ | `DispatcherServlet#doDispatch`'e breakpoint koy. Bir isteği HandlerMapping → HandlerAdapter → argument resolver'lar → `HttpMessageConverter` → exception resolver'lar boyunca adım adım izle ve diyagramını çiz. | 3 |
| Günlük | | 2 |

> Bu tek deney, birkaç bölümün öğrettiğinden fazlasını öğretir. Acele etme.

#### Hafta 18 — HTTP istemcileri, eşzamanlılık ve konsolidasyon

| Kaynak | Bölüm | Saat |
|---|---|---|
| Spring Framework Ref → *Integration → REST Clients* | `RestClient` ve HTTP Service Clients (`@HttpExchange`) ★ | 1.5 |
| Spring Boot Ref → *IO → Calling REST Services* | ★. Özellikle timeout ve bağlantı havuzu yapılandırması | 1.5 |
| Eşzamanlılık ve dayanıklılık | Boot *Core Features → Task Execution and Scheduling* ◐. Virtual thread desteği (`spring.threads.virtual.enabled`) ★. Spring Framework Ref → *Resilience Features* (`@Retryable`, `@ConcurrencyLimit`, Framework 7 ile çekirdeğe geldi) ◐ | 2 |
| Kaynak kod okuma | `SpringApplication.run` ve `AbstractApplicationContext.refresh` akışını debugger ile izle ★. (Alternatif: Spring Academy kurslarının tekrar modülleri) | 4 |
| Konsolidasyon yazısı | *"Bir Spring Boot uygulaması başlarken ve bir istek geldiğinde ne olur?"* (2–3 sayfa): environment → context refresh → BeanFactoryPostProcessor'lar (config sınıflarının ayrıştırılması, auto-config içe aktarımı) → bean'lerin oluşturulması → BeanPostProcessor'lar (proxy'ler) → gömülü Tomcat → hazır | 3 |
| Günlük + tekrar | | 3 |

**M6'da atlananlar**
- WebFlux / reaktif ✕ (§5). Spring Cloud ✕ ↺ Faz 2.3–2.4. GraalVM native ve AOT ✕ ↺ Faz 2.3.
- XML yapılandırma ✕. Spring Batch ve Spring Integration ✕. Spring AI ✕ (temeller oturduktan sonra).

**Çıkış ölçütleri**
- [ ] Bir bean'in yaşam döngüsünü sırayla anlatabiliyorum: tanım → örnekleme → bağımlılıkların doldurulması → Aware arayüzleri → BPP before → init → BPP after (proxy burada) → kullanım → destroy.
- [ ] `@Transactional` bir metodu aynı sınıfın içinden çağırınca neden transaction açılmadığını açıklayabiliyorum.
- [ ] `@Configuration` sınıflarındaki `@Bean` metotlarının neden CGLIB proxy'si üzerinden çağrıldığını biliyorum.
- [ ] Bir auto-configuration'ın neden devreye girmediğini conditions report ile bulabiliyorum.
- [ ] Property kaynaklarının öncelik sırasını ve bunun 12-factor yaklaşımıyla ilişkisini biliyorum.
- [ ] DispatcherServlet'in istek işleme adımlarını ve bir istisnanın nasıl `ProblemDetail` cevabına dönüştüğünü anlatabiliyorum.
- [ ] Dış servise timeout'suz çağrı yapmanın thread tükenmesine ve zincirleme arızaya nasıl yol açtığını açıklayabiliyorum.

---

### M7 — Hafta 19–22: Veri katmanı ve transaction'lar (60 sa)

**Amaç:** Backend mühendisliğinin en kritik alanı. Index'lerin ve sorgu planlarının mantığı, izolasyon seviyeleri ve anomaliler, MVCC, bağlantı havuzları, JPA/Hibernate'in persistence context'i ve Spring'in transaction yönetimi. Bu modülden sonra "ORM yavaş" gibi belirsiz cümleler yerine "bu ilişki LAZY ve OSIV açık olduğu için N+1 oluşuyor" diyebilmelisin.

#### Hafta 19 — Index'ler ve sorgu planları

| Kaynak | Bölüm | Saat |
|---|---|---|
| **Use The Index, Luke!** (Winand, ücretsiz) | *Anatomy of an Index* ★★, *The Where Clause* ★, *The Join Operation* ★, *Testing and Scalability* ◐, *Partial Results* (pagination) ★, *Sorting and Grouping* ◐, *Insert, Delete and Update* ◐, Ek: *Execution Plans* (PostgreSQL) ★ | 7 |
| **PostgreSQL 18 Docs** | Böl. 11 *Indexes* ◐ (index türleri, çok sütunlu, partial, index-only scan). Böl. 14 *Performance Tips* → 14.1 *Using EXPLAIN* ★ | 3 |
| Deney | 1 milyon satırlık bir tablo oluştur. `EXPLAIN (ANALYZE, BUFFERS)` ile şunları gözle: composite index'te sütun sırası, sütuna fonksiyon uygulamanın etkisi, `LIKE 'x%'` ile `'%x'` farkı, OFFSET ile keyset pagination farkı. | 4 |
| Günlük | | 1 |

#### Hafta 20 — Transaction'lar ve izolasyon

| Kaynak | Bölüm | Saat |
|---|---|---|
| **Designing Data-Intensive Applications**, 2. baskı (Kleppmann & Riccomini, 2026) | **Böl. 8 *Transactions* ★★** (ACID'in gerçek anlamı, zayıf izolasyon seviyeleri, snapshot isolation, lost update, write skew, serializability) | 5 |
| **PostgreSQL Docs → Böl. 13 *Concurrency Control*** | 13.1 *Introduction* (MVCC), 13.2 *Transaction Isolation* ★★. *Explicit Locking* ◐. Uygulama düzeyinde tutarlılık kontrolleri bölümü ★ | 3 |
| **High-Performance Java Persistence** (Mihalcea) | Böl. 6 *Transactions* ★. Kitap yoksa yazarın blogundaki izolasyon anomalileri yazıları ◐ | 2 |
| Deney | İki `psql` oturumuyla READ COMMITTED altında lost update üret. Bunu üç yolla çöz: `SELECT … FOR UPDATE`, version sütunu (iyimser kilitleme) ve REPEATABLE READ (serialization failure → retry). Write skew üret ve SERIALIZABLE'ın yakaladığını gör. | 3.5 |
| Günlük | | 1.5 |

#### Hafta 21 — JDBC, bağlantı havuzu, JPA/Hibernate'in iç işleyişi

| Kaynak | Bölüm | Saat |
|---|---|---|
| High-Performance Java Persistence | Böl. 2 *JDBC Connection Management* ★. **HikariCP wiki: *About Pool Sizing*** ★ | 2 |
| **A Short Guide to Hibernate 7** (resmî, ücretsiz; 7.4 sürümü mevcut) | Entity'ler, persistence context ve flush, sorgular, fetching ve performans bölümleri ★. Bootstrap ve yapılandırma ◐ | 4 |
| High-Performance Java Persistence, Part II | Böl. 9 *Mapping Types and Identifiers* ★ (ID üreticilerinin batching'e etkisi), Böl. 10 *Relationships* ★, **Böl. 12 *Flushing* ★★**, **Böl. 14 *Fetching* ★★**, Böl. 16 *Concurrency Control* ★. Böl. 7, 11, 13 ◐. Böl. 15 *Caching* ↺ Faz 2.2. Part III (jOOQ) ✕ | 6 |
| Deney | SQL loglama ve Hibernate statistics açıkken: entity durumlarını, dirty checking'in ürettiği UPDATE'i ve flush'ın ne zaman tetiklendiğini gözle. N+1 üret. | 2 |
| Günlük | | 1 |

#### Hafta 22 — Spring'de transaction yönetimi ve veri erişimi

| Kaynak | Bölüm | Saat |
|---|---|---|
| **Spring Framework Ref → Data Access → Transaction Management** | Transaction soyutlaması, **Declarative Transaction Management ★★** (proxy, rollback kuralları, propagation). Programatik yönetim ◐. *Transaction-bound Events* ◐ | 3 |
| **Marco Behler: *Spring Transaction Management: @Transactional In-Depth*** (ücretsiz) | ★ | 1 |
| **Spring Data JPA Reference** | Repository arayüzleri, query method'ları, projection'lar (DTO ve interface) ★, transactionality ★, locking ◐ | 3 |
| Spring Boot Ref → *Data → SQL Databases* | DataSource, Hikari ve JPA ayarları ◐. `spring.jpa.open-in-view` uyarısını ve OSIV'in risklerini öğren (Vlad Mihalcea: *The Open Session in View Anti-Pattern*) ◐ | 1 |
| **Flyway dokümantasyonu** | Migration kavramı (versioned ve repeatable) ★ | 1 |
| Deney | N+1'i join fetch, entity graph ve DTO projection ile ayrı ayrı çöz. `@Transactional` self-invocation'ı üret. Küçük bir havuzda `REQUIRES_NEW` ile bağlantı tükenmesini üret. `@Version` çakışmasında retry uygula. | 4 |
| Günlük | | 2 |

**M7'de atlananlar**
- NoSQL ✕ ↺ Faz 2.2: DDIA Böl. 3–4 ile karşılaştırmalı öğrenilecek.
- Replikasyon ve sharding ↺ Faz 2.2. Second-level cache ↺ Faz 2.2.
- Spring Data JDBC ◐ (alternatif olarak var olduğunu bil). R2DBC ✕. jOOQ ✕. Stored procedure'lar ✕.
- Kesintisiz şema migrasyonu (expand/contract) ↺ Faz 2.4.

**Çıkış ölçütleri**
- [ ] B-tree index'in nasıl çalıştığını, composite index'te sütun sırasının neden önemli olduğunu biliyorum. Seq Scan, Index Scan, Index Only Scan ve Bitmap Heap Scan arasındaki farkı plandan okuyabiliyorum.
- [ ] Read committed, snapshot isolation ve serializable seviyelerini ayırt edebiliyorum. Lost update ve write skew için birer örnek verebiliyorum. PostgreSQL'in REPEATABLE READ davranışını biliyorum.
- [ ] İyimser ve kötümser kilitleme arasında gerekçeli seçim yapabiliyorum.
- [ ] Persistence context'i, entity durumlarını, dirty checking'i ve flush zamanlamasını anlatabiliyorum.
- [ ] N+1'i tespit edip üç farklı yolla çözebiliyorum. Transaction dışında LAZY ilişkiye erişince ne olduğunu ve OSIV'in neden riskli olduğunu biliyorum.
- [ ] `REQUIRED` ve `REQUIRES_NEW` farkını, checked istisnada varsayılan olarak neden rollback olmadığını açıklayabiliyorum.
- [ ] Bağlantı havuzu boyutunu gerekçelendirebiliyorum. Virtual thread'ler ile küçük bir havuzun etkileşimini anlatabiliyorum.

---

### M8 — Hafta 23: Test stratejisi ve entegrasyon testleri (15 sa)

| Kaynak | Bölüm | Saat |
|---|---|---|
| Khorikov | Part 3: Böl. 8 *Why integration testing?* ★, Böl. 9 *Mocking best practices* ★, Böl. 10 *Testing the database* ★. Part 4: Böl. 11 *Unit testing anti-patterns* ★ | 5 |
| **Spring Boot Ref → Testing** | *Testing Spring Boot Applications* (test slice'ları: `@WebMvcTest`, `@DataJpaTest`; `@SpringBootTest`) ★. *Testcontainers* (service connection'lar) ★. *Test Utilities* ◐ | 4 |
| Spring Framework Ref → Testing | TestContext Framework → context caching ★ | 1 |
| **Software Engineering at Google** (ücretsiz) | Böl. 11 *Testing Overview* ◐, Böl. 13 *Test Doubles* ◐ | 1.5 |
| Deney | M7 deneylerini gerçek PostgreSQL ile çalışan Testcontainers testlerine çevir. Bir controller için slice testi yaz. | 2.5 |
| Günlük | | 1 |

**Atlananlar:** Contract testing ↺ Faz 2.4. Performans ve yük testi ↺ Faz 2.3. Mutation testing (PIT) ◐ esnek saatte.

**Çıkış ölçütleri**
- [ ] Bir Spring uygulamasında neyi birim, neyi entegrasyon testiyle sınayacağımı gerekçelendirebiliyorum.
- [ ] Gerçek veritabanı yerine H2 kullanmanın neden yanıltıcı olabileceğini açıklayabiliyorum.
- [ ] Spring test context önbelleğinin suite hızına etkisini ve `@MockitoBean` (eski adıyla `@MockBean`) kullanımının bu önbelleği nasıl bozduğunu biliyorum.

---

### M9 — Hafta 24–25: Güvenlik ve production'a hazırlık (30 sa)

#### Hafta 24 — Güvenlik

| Kaynak | Bölüm | Saat |
|---|---|---|
| **OWASP Top 10:2025** | On kategorinin açıklama ve önleme kısımları ★ (A01 Broken Access Control birinci sırada kaldı. A03 Software Supply Chain Failures ve A10 Mishandling of Exceptional Conditions yeni.) | 3 |
| **Spring Security in Action**, 2. baskı (Spilcă, 2024) | Böl. 1 ◐. Böl. 2 *Hello, Spring Security* ★. Böl. 3 *Managing users* ★. Böl. 4 *Managing passwords* ★. **Böl. 5 *A web app's security begins with filters* ★★**. Böl. 6 *Implementing authentications* ★. Okurken TRACE log ile filtre zincirini izle | 6 |
| **Spring Security Reference** | *Servlet Applications → Architecture* (`DelegatingFilterProxy`, `FilterChainProxy`, `SecurityFilterChain`) ★ | 1.5 |
| Spring Security in Action | Part 3'teki endpoint ve metot düzeyinde yetkilendirme bölümleri ★. Böl. 15 *Implementing an OAuth 2 resource server* ★ (bir backend'in en sık yaptığı şey: JWT doğrulama). Böl. 16 ◐. Böl. 17 (reaktif) ✕. Böl. 18 *Testing security configurations* ◐ | 3 |
| Günlük | | 1.5 |

**Atlananlar:** Authorization server yazmak ✕ (nadiren kurum içinde yazılır). SAML ✕. Kriptografi ayrıntıları ✕ (doğru kütüphaneyi doğru kullanmayı bilmek yeterli).

#### Hafta 25 — Production'a hazırlık

| Kaynak | Bölüm | Saat |
|---|---|---|
| **Docker dokümantasyonu** | *Docker concepts*: container ve image nedir, katmanlar, multi-stage build ★ | 2.5 |
| Well-Grounded Java Developer | Böl. 12 *Running Java in containers* ★ | 2 |
| Spring Boot Ref → *Packaging* | *Container Images* (verimli image'lar, Dockerfile'lar, Buildpacks) ★. *Efficient Deployments* ◐. AOT Cache, GraalVM ve CRaC ✕ ↺ Faz 2.3 | 1.5 |
| **The Twelve-Factor App** (12factor.net) | ★. Özellikle Config, Backing services, Processes, Disposability, Logs | 1 |
| Gözlemlenebilirlik | Spring Boot Ref → *Logging* ◐ (yapılandırılmış log). *Production-ready Features* → *Endpoints*, *Observability*, *Metrics*, *Tracing* ★. *Web → Graceful Shutdown* ◐. **Google SRE kitabı, Böl. 6 *Monitoring Distributed Systems*** ★ (dört altın sinyal) | 4.5 |
| CI | GitHub Docs: Java ve Maven ile build/test kılavuzu ◐ | 1 |
| Deney | Uygulamayı container'a koy ve bellek limiti ver. JVM'in heap'i nasıl boyutladığını gözle (`-XX:MaxRAMPercentage`). Actuator'ın health ve metrics uçlarını incele. | 2.5 |

**Atlananlar:** Kubernetes ✕ ↺ Faz 2.4 (kavramsal düzeyde). Prometheus/Grafana kurulumu ✕ (kavramı bil). Service mesh ✕. Terraform ✕.

**Çıkış ölçütleri**
- [ ] OWASP A01'i ve Spring'de IDOR'u önlemeyi (metot güvenliği + sahiplik kontrolü) anlatabiliyorum.
- [ ] Parola hash'leme ile şifreleme arasındaki farkı, `DelegatingPasswordEncoder`'ın neden var olduğunu biliyorum.
- [ ] Bir isteğin Spring Security filtre zincirindeki yolunu izleyebiliyorum. Resource server'da JWT doğrulama adımlarını sayabiliyorum.
- [ ] Dockerfile katmanlarının ve katmanlı jar'ların neden önemli olduğunu, container'da JVM belleğinin nasıl boyutlandığını açıklayabiliyorum.
- [ ] Dört altın sinyali, liveness ile readiness probe farkını ve log'a asla yazılmaması gerekenleri (kişisel veri, sırlar) biliyorum.

---

### Hafta 26 — Kontrol noktası B: Faz 1 finali (15 sa)

| Etkinlik | Saat |
|---|---|
| Faz 1 yetkinlik matrisine (aşağıda) göre öz değerlendirme ve tüm modüllerin çıkış soruları | 3 |
| **Uçtan uca anlatım (Faz 1'in bitirme ödevi, proje değil):** Bir `POST /orders` isteğinin yolculuğunu 4–6 sayfada yaz ve çiz. TCP accept → Tomcat thread'i → Security filtre zinciri → DispatcherServlet → validation → servis (transaction proxy'si) → Hibernate flush → PostgreSQL MVCC → commit → JSON serileştirme → metrikler ve log'lar. Her adımda "burada ne ters gidebilir?" sorusunu cevapla. | 6 |
| Karışık soru bankası: her modülden en zor 3 soru, notsuz | 4 |
| Faz 2 için kişisel planlama: hangi aşamada hangi esnekliği kullanacaksın? | 2 |

**Faz 1'i tamamlama ölçütü:** Çekirdek alanlarda (Java, eşzamanlılık, Spring, veri ve transaction'lar, test) kırmızı madde kalmaması ve tüm çıkış sorularının en az %80'inin yeşil olması.

### Faz 1 yetkinlik matrisi

**Seviye tanımları**

| Seviye | Tanım | Gözlemlenebilir işaret |
|---|---|---|
| S1 — Tanır | Terimleri ve var olan çözümleri bilir | "Bunun adı X, şu işe yarar" der |
| S2 — Uygular | Dokümana bakarak doğru kullanır | Rehberli olarak çalışan bir çözüm üretir |
| S3 — Açıklar ve teşhis eder | Nedenini, alternatiflerini, bedelini anlatır. Hatayı kök nedenine kadar izler | Notsuz açıklar, tahminleri doğru çıkar |
| S4 — Karar verir ve yönlendirir | Bağlama göre seçer, gerekçeyi yazar, başkasını yönlendirir | Tasarım dokümanı ve ADR yazar, inceleme yapar |

| Alan | Faz 1 hedefi | Kanıt |
|---|---|---|
| Java dili ve standart kütüphane | S3 | M1 çıkış soruları. Kod incelemesinde Effective Java maddesini gerekçe olarak kullanabilmek |
| JVM | S2–S3 | Heap dump'tan sızıntı bulmak, GC log'u okumak, bytecode'dan derleyici davranışını açıklamak |
| Eşzamanlılık | S3 | Happens-before ile bir hatayı açıklamak, havuz boyutunu gerekçelendirmek |
| Test | S3 | Birim/entegrasyon ayrımını gerekçelendirmek, Testcontainers ile test yazmak |
| HTTP ve API tasarımı | S3 | Kâğıt üstü tasarımdaki her kararın RFC veya kılavuz dayanağı |
| Spring Core, Boot, MVC | S3 | Bean yaşam döngüsü, proxy, auto-config koşulları, istek akışı |
| SQL, index, transaction | S3 | EXPLAIN yorumu, izolasyon anomalisini üretip çözmek |
| JPA/Hibernate ve Spring Data | S3 | N+1 tespiti ve çözümü, persistence context, propagation |
| Güvenlik | S2 | Filtre zinciri akışı, OWASP A01 önlemleri, parola saklama |
| Container ve gözlemlenebilirlik | S2 | Dockerfile katmanları, container'da JVM belleği, dört altın sinyal |
| Dağıtık sistem kavramları | S1 | Terimleri bilmek (Faz 2'nin konusu) |
| Git, Maven, debugger | S3 | Rebase/reset açıklamak, bağımlılık çatışması çözmek |

> Çıkış soruları aynı zamanda teknik mülakat hazırlığıdır. Algoritma ve veri yapısı pratiği esnek saatlerde yürür.

---

## 4. FAZ 2 — Bağımsız düşünen mühendis

### 4.1 Faz 2'nin mantığı

Faz 1 "nasıl çalışır?" sorusunu cevapladı. Faz 2 **"neden böyle tasarlandı, başka nasıl olabilirdi ve hangisini ne zaman seçerim?"** sorusunu cevaplıyor. Sıralama küçükten büyüğe gidiyor:

```
2.1 Kod ve modül düzeyinde tasarım  ──►  2.2 Veri sistemleri  ──►  2.3 Dağıtık sistemler ve güvenilirlik  ──►  2.4 Mimari ve karar verme
   (karmaşıklık, sınırlar, alan)        (depolama, replikasyon,     (arıza, zaman, konsensüs,              (stiller, trade-off'lar,
                                         sharding, mesajlaşma)       dayanıklılık, gözlemlenebilirlik)       ADR, tasarım dokümanı)
```

Mimari kararlar modül tasarımı ilkelerinin büyük ölçekte uygulanmasıdır. Dağıtık sistemleri anlamak veri sistemlerini anlamayı gerektirir. Mimari stilleri (microservices, event-driven) ancak altlarındaki dağıtık sistem bedelini bilerek değerlendirebilirsin.

### 4.2 Zaman modeli

- **Varsayım:** Mezuniyet sonrası tam zamanlı çalışırken haftada ~12 saat. 4 aşama × 13 hafta ≈ 12 ay.
- Haftada 15–20 saat ayırabilirsen aynı içerik ~8–9 ayda biter. Sıra değişmez.
- Her aşama, ikişer haftalık 6 bloktan ve 1 değerlendirme haftasından oluşur. Bir blok yaklaşık 24 saattir: ~20 saati tablodaki içeriğe, ~4 saati sürekli pratiklere (§4.8) ayrılır.
- Faz 2'de iş deneyimin en değerli kaynağın olur. Her blokta okuduğunu işteki bir sisteme bağla: "Bizim sistemde bu nasıl? Neden?"

---

### 4.3 Aşama 2.1 — Yazılım tasarımı ve karmaşıklık yönetimi (Ay 1–3)

**Amaç:** Kod ve modül düzeyinde iyi tasarımı tanımlayabilmek, alan modelini ve sınırları gerekçeli çizebilmek. **Neden önce bu:** İşte her gün kod yazıp inceleyeceksin. Tasarım dili (derin modül, bilgi sızıntısı, bounded context) teknik tartışmanın ortak dilidir.

| Blok | Hafta | İçerik ve bölümler | Saat | Çıktı |
|---|---|---|---|---|
| B1 | 1–2 | **A Philosophy of Software Design**, 2. baskı (Ousterhout, 2021): Böl. 1–9 ★ (karmaşıklığın doğası, stratejik ve taktik programlama, *Modules Should Be Deep*, *Information Hiding and Leakage*, *General-Purpose Modules are Deeper*, katmanlar ve soyutlamalar, karmaşıklığı aşağı çekmek, birleştirmek mi ayırmak mı) | 12 | — |
| | | Spring kaynak kodunu APOSD gözüyle oku: `TransactionInterceptor` / `TransactionAspectSupport` | 4 | — |
| | | Faz 1 deney kodundan bir parçayı APOSD diliyle eleştir | 4 | 2 sayfalık tasarım eleştirisi |
| B2 | 3–4 | APOSD Böl. 10–22 ★ (özellikle *Define Errors Out of Existence*, *Design it Twice*, *Designing for Performance*, 2. baskıda eklenen *Decide What Matters* ve Clean Code karşılaştırmaları) | 8 | — |
| | | **Refactoring**, 2. baskı (Fowler, 2018): Böl. 1–4 ★ (ilk örnek, ilkeler, kod kokuları, test inşası). Katalog ◐ (referans olarak kullan) | 8 | — |
| | | *Design it Twice* alıştırması: bir arayüzü iki farklı biçimde tasarla, karşılaştır | 4 | 1 sayfalık karşılaştırma |
| B3 | 5–6 | **Learning Domain-Driven Design** (Khononov, 2021), Part I: Böl. 1–4 ★ (iş alanı ve alt alanlar, ubiquitous language, bounded context, context'lerin entegrasyonu) | 12 | — |
| | | Tanıdığın bir alan (ör. üniversite ders kaydı) için core/supporting/generic alt alanlar ve context map | 4 | Kâğıt üstü context map |
| | | Günlük | 4 | — |
| B4 | 7–8 | LDDD Part II: Böl. 5–9 ★ (basit ve karmaşık iş mantığının modellenmesi, aggregate'ler, zaman boyutu ve event sourcing ◐, mimari desenler: katmanlı, ports & adapters, CQRS, iletişim desenleri) | 14 | — |
| | | Aggregate sınırı belirleme alıştırması (B3'teki alan üzerinde) | 3 | Gerekçeli aggregate listesi |
| | | Günlük | 3 | — |
| B5 | 9–10 | LDDD Böl. 10 *Design Heuristics* ★, Böl. 11 ◐, Böl. 13 *Domain-Driven Design in the Real World* ◐ | 6 | — |
| | | **Spring Modulith referansı** ★: modül yapısı, sınır doğrulama, application event'ler, modül testleri | 6 | — |
| | | Alistair Cockburn, *Hexagonal Architecture* makalesi ◐ | 1 | — |
| | | Faz 1 deney deposunu veya küçük bir açık kaynak Spring uygulamasını modül sınırları açısından incele | 4 | İnceleme notu |
| | | Günlük | 3 | — |
| B6 | 11–12 | **Birini seç:** *Balancing Coupling in Software Design* (Khononov, 2024) ◐/★ **veya** *Working Effectively with Legacy Code* (Feathers) seçili bölümler (seam'ler, kodu test altına almak) | 12 | — |
| | | Açık kaynak bir Spring projesinde tasarım incelemesi | 6 | Tasarım inceleme yazısı |
| | | Günlük | 2 | — |
| Değerlendirme | 13 | Çıkış soruları + aşama boyunca yazdıklarını yeniden oku ve revize et | 12 | — |

**Atlananlar:** GoF *Design Patterns* kitabını baştan sona okumak ✕ (desenleri ihtiyaç anında katalog gibi kullan). "Clean Architecture"ı dogmatik biçimde uygulamak ✕ (APOSD'nin karşı argümanlarıyla eleştirel oku). Event sourcing'e derin dalış ↺ (iş gerektirirse).

**Çıkış ölçütleri**
- [ ] Karmaşıklığın üç belirtisini (değişikliğin büyümesi, bilişsel yük, bilinmeyen bilinmeyenler) gerçek bir kod parçasında gösterebiliyorum.
- [ ] Derin ve sığ modül farkını, bilgi sızıntısının nedenlerini (ör. zamansal ayrıştırma) açıklayabiliyorum.
- [ ] Bir alan için bounded context'leri ve aralarındaki entegrasyon desenlerini gerekçeli çizebiliyorum.
- [ ] DDD'nin taktik desenlerinin ne zaman gereksiz karmaşıklık olduğunu söyleyebiliyorum (transaction script yeterli olduğunda).
- [ ] Testlerle güvence altına alınmış bir refactoring planı yazabiliyorum.

---

### 4.4 Aşama 2.2 — Veri sistemlerini derinlemesine anlamak (Ay 4–6)

**Amaç:** Depolama motorlarından replikasyona, sharding'den mesajlaşmaya kadar veri sistemlerinin trade-off'larını bilmek ve erişim desenine göre seçim yapabilmek.

**Ana kaynak:** *Designing Data-Intensive Applications*, 2. baskı (Kleppmann & Riccomini, Şubat/Mart 2026). 1. baskıyı okuduysan bile 2. baskıyı oku: bölümler yeniden düzenlendi (ör. Böl. 1 *Trade-Offs in Data Systems Architecture*, Böl. 7 *Sharding*).

| Blok | Hafta | İçerik ve bölümler | Saat | Çıktı |
|---|---|---|---|---|
| B1 | 1–2 | DDIA 2. baskı: Böl. 1 *Trade-Offs in Data Systems Architecture* ★, Böl. 2 *Defining Nonfunctional Requirements* ★, Böl. 3 *Data Models and Query Languages* ★ | 14 | — |
| | | Faz 1'deki kâğıt üstü API'nin fonksiyonel olmayan gereksinimlerini sayılarla yaz (p99 gecikme, throughput, veri hacmi, tutarlılık beklentisi) | 3 | 1 sayfalık gereksinim tablosu |
| | | Günlük | 3 | — |
| B2 | 3–4 | DDIA Böl. 4 *Storage and Retrieval* ★★ (LSM ve B-tree) | 6 | — |
| | | **CMU 15-445/645, Fall 2025** (YouTube'da ücretsiz): depolama, buffer pool, hash table ve B+tree derslerinden 3–4 ders ◐/★ | 8 | — |
| | | Deney: PostgreSQL'de bir tablonun sayfa yapısını `pageinspect` uzantısıyla incele ◐ | 3 | — |
| | | Günlük | 3 | — |
| B3 | 5–6 | DDIA Böl. 5 *Encoding and Evolution* ★. DDIA Böl. 8'i yeniden oku ★ | 8 | — |
| | | CMU 15-445: eşzamanlılık kontrolü (2PL, MVCC) ve kurtarma (WAL) dersleri ◐ | 6 | — |
| | | Bir JSON şemasında geriye ve ileriye uyumlu / uyumsuz değişikliklerin listesi | 3 | Uyumluluk kontrol listesi |
| | | Günlük | 3 | — |
| B4 | 7–8 | DDIA Böl. 6 *Replication* ★★, Böl. 7 *Sharding* ★★ | 14 | — |
| | | PostgreSQL dokümantasyonunun yüksek erişilebilirlik ve replikasyon bölümü ◐ (kavramlar) | 2 | — |
| | | Günlük | 4 | — |
| B5 | 9–10 | **Önbellekleme:** Redis dokümantasyonu (veri tipleri, eviction, persistence) ◐. Spring Boot Ref *IO → Caching* ◐. HPJP Böl. 15 *Caching* ◐. Cache-aside, stampede ve invalidation kavramları | 8 | — |
| | | **Mesajlaşma:** Apache Kafka dokümantasyonu, *Design* bölümü ★. *Kafka: The Definitive Guide*, 2. baskı: Böl. 3 *Kafka Producers*, Böl. 4 *Kafka Consumers* ★ | 9 | — |
| | | Günlük | 3 | — |
| B6 | 11–12 | Kafka DG: Böl. 7 *Reliable Data Delivery* ★, Böl. 8 *Exactly-Once Semantics* ★ | 5 | — |
| | | **microservices.io:** *Transactional Outbox*, *Idempotent Consumer*, *Saga* desen sayfaları ★ | 2 | — |
| | | DDIA Böl. 12 *Stream Processing* ★ | 6 | — |
| | | **Spring for Apache Kafka referansı** ◐ (hata yönetimi, retry, dead-letter topic) | 3 | — |
| | | Günlük | 4 | — |
| Değerlendirme | 13 | Çıkış soruları + bir veri deposu seçim ADR'si yaz (ör. "Sipariş geçmişi için PostgreSQL mi, ayrı bir okuma modeli mi?") | 12 | ADR |

**Kaynak notları**
- *Kafka: The Definitive Guide* 2. baskı Kasım 2021 tarihli, yani Kafka'nın ZooKeeper'sız KRaft dönemi öncesi. Producer, consumer ve teslim garantisi bölümleri kavramsal olarak geçerli. Kurulum ve yönetim bölümleri ✕. Daha yeni bir alternatif olarak *Kafka for Architects* (Manning, Ocak 2026) çıktı, ancak içeriğini bu müfredat için doğrulamadım.
- DDIA Böl. 11 *Batch Processing* ◐, Böl. 13 ◐, Böl. 14 *Doing the Right Thing* ◐ (veri etiği, esnek saatte okunmaya değer).

**Çıkış ölçütleri**
- [ ] Verilen erişim desenleri için veri modeli ve depolama motoru seçimini gerekçelendirebiliyorum. LSM ile B-tree trade-off'larını anlatabiliyorum.
- [ ] Replikasyon gecikmesinin yol açtığı anomalileri (read-your-writes, monotonic reads) ve çözümlerini biliyorum.
- [ ] Anahtar ve aralık bazlı sharding'i, sıcak nokta (hot spot) sorununu açıklayabiliyorum.
- [ ] Şema evrimini geriye/ileriye uyumluluk açısından değerlendirebiliyorum.
- [ ] "En az bir kez teslim + idempotency" yaklaşımını ve outbox'ın neden "dual write"tan güvenli olduğunu açıklayabiliyorum.
- [ ] Kafka, klasik bir mesaj kuyruğu ve veritabanı tablosu kuyruğu arasında bağlama göre seçim yapabiliyorum.
- [ ] Bir önbelleğin tutarlılık bedelini ve invalidation stratejilerini tartışabiliyorum.

---

### 4.5 Aşama 2.3 — Dağıtık sistemler, güvenilirlik ve production mühendisliği (Ay 7–9)

**Amaç:** Kısmi arızayı, zamanın ve sıranın belirsizliğini, konsensüsün gerekliliğini anlamak. Dayanıklılık desenlerini bedelleriyle uygulayabilmek, SLO tanımlayabilmek, bir performans sorununu ölçümle teşhis edebilmek.

| Blok | Hafta | İçerik ve bölümler | Saat | Çıktı |
|---|---|---|---|---|
| B1 | 1–2 | **Martin Kleppmann, Cambridge *Distributed Systems* dersleri** (8 derslik seri, YouTube'da ücretsiz + alıştırmalı ders notları): dersler 1–4 ★ (RPC, sistem modelleri ve arıza türleri, zaman ve saatler, broadcast ve mantıksal zaman) | 15 | Ders notu alıştırmalarının çözümleri |
| | | Günlük | 5 | — |
| B2 | 3–4 | Kleppmann dersleri 5–8 ★ (replikasyon, konsensüs ve Raft, tutarlılık modelleri, vaka çalışmaları) | 10 | — |
| | | DDIA Böl. 9 *The Trouble with Distributed Systems* ★★ | 6 | — |
| | | Günlük | 4 | — |
| B3 | 5–6 | DDIA Böl. 10 *Consistency and Consensus* ★★ | 7 | — |
| | | Makaleler (S. Keshav'ın *How to Read a Paper* üç geçiş yöntemiyle): Lamport 1978, *Time, Clocks, and the Ordering of Events in a Distributed System* ★. Ongaro & Ousterhout 2014, *In Search of an Understandable Consensus Algorithm* (Raft) ★ | 8.5 | Her makale için 1 sayfalık özet |
| | | Günlük | 4.5 | — |
| B4 | 7–8 | **Release It!**, 2. baskı (Nygard, 2018): Böl. 4 *Stability Antipatterns* ★★, Böl. 5 *Stability Patterns* ★★ | 7 | — |
| | | Spring Framework Ref → *Resilience Features* ★. Resilience4j dokümantasyonu (circuit breaker, bulkhead, rate limiter, time limiter) ◐ | 4 | — |
| | | Dean & Barroso 2013, *The Tail at Scale* ★ | 2 | — |
| | | *Understanding Distributed Systems*, 2. baskı (Vitillo) dayanıklılık bölümleri ◐ | 4 | — |
| | | Günlük | 3 | — |
| B5 | 9–10 | **Google SRE kitabı** (ücretsiz): Böl. 3 *Embracing Risk*, 4 *Service Level Objectives*, 12 *Effective Troubleshooting*, 15 *Postmortem Culture*, 21 *Handling Overload*, 22 *Addressing Cascading Failures* ★ | 11 | — |
| | | **OpenTelemetry dokümantasyonu, *Concepts*** ★ (trace'ler, metrikler, log'lar, context propagation). Micrometer *Observation API* ◐ | 5 | — |
| | | Kamuya açık bir postmortem'i SRE Böl. 15'in çerçevesiyle analiz et | 2 | Analiz notu |
| | | Günlük | 2 | — |
| B6 | 11–12 | **Optimizing Cloud Native Java**, 2. baskı: performans testi metodolojisi, mikro-benchmark, JIT ve profiling bölümleri ◐/★ | 8 | — |
| | | **JMH örnekleri** (jmh-samples) ★. async-profiler README ◐. Brendan Gregg, *The USE Method* ★. JCiP Böl. 12 ◐ | 8 | — |
| | | Deney: bir JMH benchmark'ı yaz, warmup ve dead code elimination etkisini yorumla. async-profiler ile flame graph çıkar. | 3 | — |
| | | Günlük | 1 | — |
| Değerlendirme | 13 | Çıkış soruları + bir API için SLI/SLO ve hata bütçesi dokümanı | 12 | SLO dokümanı |

**Atlananlar:** MIT 6.5840 (Bahar 2026) labları ✕: Go ile kapsamlı programlama gerektiriyor, proje niteliğinde. Ders programındaki okuma listesini ve notları ◐ olarak kullanabilirsin. Paxos ayrıntıları ✕ (Raft yeterli). Byzantine hata toleransı ✕. CRDT ◐ (Kleppmann'ın son dersinde kavramsal olarak geçiyor).

**Çıkış ölçütleri**
- [ ] Timeout ve retry'ın birlikte nasıl retry fırtınasına dönüşebileceğini açıklayabiliyor, exponential backoff + jitter + retry bütçesiyle tasarım yapabiliyorum.
- [ ] Kısmi arıza, ağ bölünmesi ve saat kayması gibi arıza modlarının tasarım kararlarına etkisini anlatabiliyorum.
- [ ] Linearizability ile eventual consistency farkını ve konsensüsün ne zaman gerektiğini (ve neden kendi algoritmanı yazmaman gerektiğini) biliyorum.
- [ ] Bir API için SLI, SLO ve hata bütçesi tanımlayabiliyorum.
- [ ] Kuyruk gecikmesini (tail latency) ve azaltma tekniklerini açıklayabiliyorum.
- [ ] CPU ve tahsis (allocation) sıcak noktalarını profiling ile bulabiliyor, bulguyu ölçümle doğrulayabiliyorum.
- [ ] Suçlamasız (blameless) bir postmortem yazabiliyorum.

---

### 4.6 Aşama 2.4 — Mimari, karar verme ve teknik iletişim (Ay 10–12)

**Amaç:** Mimari karakteristikleri belirlemek, stiller arasında trade-off'a dayalı seçim yapmak, kararı ADR ve tasarım dokümanıyla yazmak, bir tasarım incelemesini yönetebilmek.

| Blok | Hafta | İçerik ve bölümler | Saat | Çıktı |
|---|---|---|---|---|
| B1 | 1–2 | **Fundamentals of Software Architecture**, 2. baskı (Richards & Ford, 2025): Böl. 1 *Introduction* ve Part I, Böl. 2–8 ★ (*Architectural Thinking*, *Modularity*, *Architectural Characteristics Defined*, *Identifying…*, *Measuring and Governing…*, *The Scope of…*, *Component-Based Thinking*) | 14 | — |
| | | Bir senaryo için mimari karakteristikleri belirle ve önceliklendir | 3 | Karakteristik tablosu |
| | | Günlük | 3 | — |
| B2 | 3–4 | FoSA Part II: Böl. 9 *Foundations* ★, 10 *Layered* ◐, 11 *Modular Monolith* ★, 14 *Service-Based* ★, 15 *Event-Driven* ★, 18 *Microservices* ★, 19 *Choosing the Appropriate Architecture Style* ★★, 20 *Architectural Patterns* ◐. Böl. 12, 13, 16, 17 ◐ (tara) | 15 | — |
| | | Aynı senaryo için modular monolith ile microservices karşılaştırması | 3 | 1 sayfalık karşılaştırma |
| | | Günlük | 2 | — |
| B3 | 5–6 | FoSA Part III: Böl. 21 *Architectural Decisions* ★★, 22 *Analyzing Architecture Risk* ★, 23 *Diagramming Architecture* ★, 27 *The Laws of Software Architecture, Revisited* ★. Böl. 24–26 ◐ | 9 | — |
| | | Michael Nygard, *Documenting Architecture Decisions* (ADR) ★. Malte Ubl, *Design Docs at Google* ★. C4 modeli (c4model.com) ◐ | 4 | — |
| | | B2'deki karşılaştırmayı bir ADR'ye ve C4 seviye 1–2 diyagramına dönüştür | 4 | ADR + diyagram |
| | | Günlük | 3 | — |
| B4 | 7–8 | **Building Microservices**, 2. baskı (Newman, 2021): servis sınırlarını modelleme, monolitten ayrıştırma, iletişim stilleri, iş akışı (saga), dayanıklılık bölümleri ◐/★ | 8 | — |
| | | LDDD Part IV: Böl. 14 *Microservices*, Böl. 15 *Event-Driven Architecture* ★ | 4 | — |
| | | *Software Architecture: The Hard Parts* (Ford vd., 2021): servis granülaritesi, veri ayrıştırma, dağıtık transaction'lar ◐ | 5 | — |
| | | Günlük | 3 | — |
| B5 | 9–10 | **OWASP Cheat Sheet Series:** Authentication, Authorization, Session Management, Password Storage, Logging ◐ | 4 | — |
| | | OWASP *Threat Modeling Cheat Sheet* + STRIDE ★ | 3 | Bir uç nokta için tehdit modeli |
| | | OAuth 2 / OpenID Connect derinleşmesi: Spring Security in Action 2. baskının ilgili bölümleri ◐ | 3 | — |
| | | **Kubernetes dokümantasyonu, *Concepts*** ★ (Pod, Deployment, Service, ConfigMap/Secret, probe'lar, resource request/limit; kavramsal düzeyde). Spring Boot Actuator health group'larının probe'larla ilişkisi ◐ | 7 | — |
| | | Günlük | 3 | — |
| B6 | 11–12 | **Tasarım pratiği:** §4.7'deki listeden 3 yazılı sistem tasarımı (her biri ~4 saat, şablona göre) | 12 | 3 tasarım dokümanı |
| | | **Software Engineering at Google:** Böl. 9 *Code Review* ★, Böl. 10 *Documentation* ◐, Böl. 15 *Deprecation* ◐ | 5 | — |
| | | Günlük | 3 | — |
| Değerlendirme | 13 | Faz 2 final değerlendirmesi (§4.10) | 12 | — |

**Kaynak notu:** *Microservices Patterns*'ın 2. baskısı (Richardson) Manning'de erken erişimde ve basılı hâlinin 2027 ilkbaharında çıkması bekleniyor. İsteğe bağlı: B4'te erken erişim sürümünü okuyabilir ya da basılı baskıyı bekleyebilirsin.

**Çıkış ölçütleri**
- [ ] Bir senaryo için mimari karakteristikleri belirleyip önceliklendirebiliyorum. "Her şeyi optimize etmek"in neden mümkün olmadığını açıklayabiliyorum.
- [ ] Modular monolith, service-based, event-driven ve microservices arasında ekip yapısı, dağıtım bağımsızlığı, veri sahipliği ve operasyonel bedel üzerinden seçim yapabiliyorum.
- [ ] En az iki alternatifi ve red gerekçelerini içeren bir ADR ve tasarım dokümanı yazabiliyorum.
- [ ] Bir tasarımın risklerini analiz edip C4 diyagramlarıyla iletebiliyorum.
- [ ] Bir tasarım incelemesinde §4.9'daki soruları kullanarak yapıcı ve isabetli sorular sorabiliyorum.

---

### 4.7 Tasarım alıştırmaları: şablon ve soru bankası

**Şablon** (her tasarım 2–4 sayfa):
1. Problem ve bağlam. Kapsam dışı olanlar.
2. Fonksiyonel gereksinimler. **Sayısal** fonksiyonel olmayan gereksinimler (trafik, veri hacmi, p99 gecikme, erişilebilirlik hedefi, tutarlılık beklentisi).
3. API taslağı ve veri modeli.
4. Mimari: bileşenler ve veri akışı (C4 seviye 2).
5. Tutarlılık ve transaction sınırları. İdempotency.
6. Arıza modları: her bağımlılık çökerse ya da yavaşlarsa ne olur?
7. Gözlemlenebilirlik: hangi SLI'lar, hangi alarmlar?
8. **Değerlendirilen alternatifler ve red gerekçeleri.**
9. Geçiş ve geri dönüş (rollback) planı.
10. Açık sorular ve "hangi veri kararımı değiştirir?"

**Soru bankası** (2.4/B6'da 3'ünü seç, kalanlarını Faz 2 sonrasında sürdür):
- Dağıtık bir rate limiter
- İdempotent bir ödeme API'si
- Bildirim (notification) sistemi: e-posta/SMS/push, retry, öncelik
- Sipariş + stok rezervasyonu (saga ile)
- Dağıtık iş zamanlayıcı (distributed job scheduler)
- Okuma ağırlıklı ürün kataloğu (önbellek + okuma replikaları)

Mülakat odaklı sistem tasarımı kitapları ek soru kaynağı olarak kullanılabilir. Ancak oradaki çözümler basitleştirilmiştir. Onları kabul edilecek cevaplar olarak değil, sorgulanacak tasarımlar olarak oku.

### 4.8 Sürekli pratikler (her hafta ~2 saat, blok saatlerine dahil)

| Pratik | Sıklık | Nasıl |
|---|---|---|
| **Karar günlüğü** | Her teknik kararda | Bağlam, seçenekler, seçilen, beklenen sonuç, gözden geçirme tarihi. 3 ay sonra geri dön: tahminin tuttu mu? Karar verme becerisini en hızlı geliştiren pratik budur. |
| **Kaynak kod okuma** | Haftada 30–60 dk | Her okumayı bir soruya bağla. Öneri listesi: `TransactionAspectSupport`, `AbstractAutoProxyCreator`, `DispatcherServlet`, `HikariPool`, Spring Boot'un bir auto-configuration sınıfı. |
| **Postmortem okuma** | Ayda 1 | Kamuya açık postmortem derlemeleri (ör. GitHub'daki `danluu/post-mortems` listesi). Soru: "Bu arıza bizim sistemde olur muydu?" |
| **Teknik yazı** | Her aşamada en az 1 | Tasarım dokümanı, ADR veya teknik açıklama. Yazmak düşünceyi netleştirir ve teknik tartışmaya hazırlar. |
| **Sürüm takibi** | Ayda 1 | Spring Boot (yılda iki sürüm), JDK (Mart ve Eylül), InfoQ'nun haftalık Java ve Spring özetleri. Yeniliği değil, neyin neden değiştiğini oku. |

### 4.9 Teknik kararları sorgulama çerçevesi

Bir tasarımı incelerken, bir teknik tartışmaya katılırken veya kendi kararını verirken bu soruları kullan:

**Problem ve gereksinim**
1. Çözülen problem tam olarak ne? Başarı nasıl ölçülecek?
2. Fonksiyonel olmayan gereksinimler sayısal mı? (Yük, gecikme, veri hacmi, tutarlılık)

**Alternatifler**
3. En az iki gerçek alternatif değerlendirildi mi? "Hiçbir şey yapmamak" da bir alternatif mi?
4. Seçilmeyen seçeneğin en güçlü savunusu ne? (Steelman)

**Sonuçlar ve riskler**
5. Bu karar neyi zorlaştırıyor? Hangi bedeli kabul ediyoruz?
6. Arıza modları neler? Bağımlılıklar yavaşlarsa ya da çökerse ne olur?
7. Veri sahipliği ve tutarlılık sınırları nerede?

**Geri alınabilirlik ve uygulama**
8. Karar geri alınabilir mi (iki yönlü kapı) yoksa kalıcı mı (tek yönlü kapı)? Kalıcıysa daha fazla kanıt topla.
9. Geçiş, dağıtım ve geri dönüş planı ne? Nasıl test edilecek?
10. Operasyonel yük kime düşüyor? Nöbetçi mühendis bunu nasıl teşhis edecek?

**Öğrenme**
11. Hangi veri ya da gözlem bu kararı değiştirir?
12. Kararı ne zaman yeniden değerlendireceğiz?

**Tartışma davranışları:** Fikre değil kanıta bağlan. Karşı görüşü önce en güçlü hâliyle ifade et. Belirsizliği açıkça söyle ("Bu konuda veriye sahip değiliz"). Karar verildikten sonra katılmasan da destekle (disagree and commit) ve gözden geçirme noktası öner.

### 4.10 Faz 2 yetkinlik matrisi ve final değerlendirmesi

| Alan | Faz 2 hedefi | Kanıt |
|---|---|---|
| Kod ve modül tasarımı | S4 | Kod incelemesinde APOSD/DDD diliyle gerekçeli öneri. Refactoring planı |
| Alan modelleme (DDD) | S3 | Context map, aggregate sınırları ve gerekçeleri |
| Veri sistemleri | S3–S4 | Veri deposu seçim ADR'si. Replikasyon ve sharding trade-off'ları |
| Mesajlaşma ve olay tabanlı sistemler | S3 | Outbox ve idempotent consumer tasarımı. Teslim garantilerinin analizi |
| Dağıtık sistemler | S3 | Arıza modu analizi. Tutarlılık modellerinin seçimi |
| Güvenilirlik ve SRE | S3 | SLO dokümanı, postmortem, dayanıklılık deseni seçimi |
| Gözlemlenebilirlik ve performans | S3 | Profiling ile teşhis. JMH ile doğru ölçüm |
| Mimari stiller ve karar verme | S3–S4 | ADR'ler, tasarım dokümanları, risk analizi |
| Güvenlik | S3 | Tehdit modeli. Kimlik doğrulama ve yetkilendirme tasarımı |
| Platform (container, Kubernetes) | S2 | Probe'lar, kaynak limitleri ve JVM etkileşimi |
| Teknik iletişim | S4 | Tasarım incelemesi yönetimi. Yazılı gerekçelendirme |

**Bağımsız mühendis ölçütleri (Faz 2 finali).** Aşağıdakilerin her birini son üç ayda en az bir kez yaptığına dair somut bir örnek gösterebilmelisin:

- [ ] Belirsiz bir gereksinimi sorularla netleştirip sayısal fonksiyonel olmayan gereksinimlere dönüştürdüm.
- [ ] Bir problem için en az iki alternatif üretip trade-off'ları yazılı olarak karşılaştırdım.
- [ ] Bir kararın geri alınabilirliğini ve riskini değerlendirip kanıt toplama düzeyini buna göre ayarladım.
- [ ] Kararımı geçiş planı, test stratejisi, gözlemlenebilirlik ve geri dönüş planıyla birlikte uyguladım.
- [ ] Sonucu ölçtüm ve gerektiğinde kararımı revize ettim (karar günlüğü kanıtı).
- [ ] Bir tasarım incelemesinde başkasının tasarımındaki önemli bir riski yapıcı biçimde ortaya çıkardım.
- [ ] Bir production sorununu hipotez → ölçüm → doğrulama döngüsüyle kök nedenine kadar izledim.
- [ ] Bir teknik tartışmada karşı görüşü en güçlü hâliyle ifade ettim ve kanıta dayanarak fikrimi değiştirdim veya savundum.

---

## 5. Bilinçli olarak dışarıda bırakılanlar

| Konu | Neden dışarıda | Ne zaman dönebilirsin |
|---|---|---|
| Reaktif programlama (WebFlux, Reactor) | Virtual thread'ler, bloklayan programlama modelini çoğu IO ağırlıklı serviste yeniden ölçeklenebilir kıldı. Reaktif model ciddi bilişsel maliyet getirir. | İş yerin kullanıyorsa veya akış (streaming) ağırlıklı bir sistemle çalışıyorsan |
| Kotlin | Önce Java'da ve JVM'de derinlik. Kotlin aynı platformda kolayca eklenir. | Faz 2 sonrasında veya iş gerektirdiğinde |
| Gradle | Maven ile bağımlılık modelini öğrenmek yeterli. Gradle birkaç günde eklenir. | İş gerektirdiğinde |
| GraphQL | Belirli istemci ihtiyaçlarına yönelik. Temel REST yetkinliğinden sonra gelir. | İhtiyaç olduğunda |
| Spring Cloud (Netflix yığını vb.) | Dağıtık sistem anlayışı olmadan kullanılırsa yanlış kararlara yol açar. Birçok işlevi artık platform (Kubernetes) üstleniyor. | Faz 2.3–2.4 sonrasında |
| Jakarta EE tam yığın | Servlet, JPA ve Bean Validation zaten Spring üzerinden öğreniliyor. | Jakarta EE kullanan bir işte |
| Sertifikalar (OCP, Spring Professional) | Bu müfredat içeriği zaten kapsıyor. Öğrenmeye katkısı sınırlı. | CV ihtiyacı doğarsa, esnek saatte |
| Frontend | Kapsam dışı | — |
| Spring AI / LLM entegrasyonu | Temeller oturduktan sonra anlamlı | Faz 1 sonrasında, isteğe bağlı |
| GoF kitabını baştan sona okumak | Desenler Effective Java'da, Spring kaynak kodunda ve Refactoring'de pratik bağlamıyla geçiyor. | Mülakat hazırlığı için esnek saatte bir özet kitap (ör. *Head First Design Patterns*) |
| Kubernetes operasyonu | New grad için kavramsal düzey yeterli. Operasyonel derinlik işte kazanılır. | İş gerektirdiğinde |

---

## 6. Kaynaklara erişim ve satın alma önceliği

**Ücretsiz kaynaklar (müfredatın yaklaşık yarısı):** Pro Git, MIT Missing Semester, dev.java, JUnit 6 User Guide, JVM Specification, Oracle GC Tuning Guide, OpenJDK JEP'leri, High Performance Browser Networking, MDN, RFC 9110 ve 9457, Zalando API Guidelines, Tomcat dokümantasyonu, Spring Framework / Boot / Security / Data / Modulith referansları, Use The Index Luke, PostgreSQL dokümantasyonu, A Short Guide to Hibernate 7, HikariCP wiki, Marco Behler ve Vlad Mihalcea'nın blog yazıları, Flyway dokümantasyonu, OWASP Top 10 ve Cheat Sheet Series, 12factor.net, Docker ve Kubernetes dokümantasyonu, Google SRE kitabı, Software Engineering at Google, Kleppmann'ın Cambridge dersleri, CMU 15-445 dersleri, microservices.io, OpenTelemetry dokümantasyonu, klasik makaleler (Lamport, Raft, The Tail at Scale).

**Ücretli kitaplar, öncelik sırasıyla**

| Öncelik | Faz 1 | Faz 2 |
|---|---|---|
| 1 | Core Java, Vol. I (14. baskı) | Designing Data-Intensive Applications (2. baskı) |
| 2 | Java Concurrency in Practice | A Philosophy of Software Design (2. baskı) |
| 3 | Effective Java (3. baskı) | Fundamentals of Software Architecture (2. baskı) |
| 4 | Unit Testing Principles, Practices, and Patterns | Learning Domain-Driven Design |
| 5 | High-Performance Java Persistence | Release It! (2. baskı) |
| 6 | Spring Start Here (2. baskı) | Refactoring (2. baskı) |
| 7 | Spring Security in Action (2. baskı) | Kafka: The Definitive Guide (2. baskı) |
| 8 | Troubleshooting Java (2. baskı) | Building Microservices (2. baskı), Optimizing Cloud Native Java (2. baskı) |
| 9 | The Well-Grounded Java Developer (2. baskı; yalnızca Böl. 4, 7, 12 kullanılıyor) | Software Architecture: The Hard Parts |

**Abonelik seçeneği:** Bu kitapların çoğu (Pearson, O'Reilly ve Manning yayınları) O'Reilly Learning platformunda bulunuyor. Çok sayıda kitabı tek tek almak yerine abonelik daha ekonomik olabilir. Üniversite kütüphanen bu platforma erişim sağlıyor olabilir, kontrol et.

---

## 7. Doğrulama notları ve bağlantılar

### 7.1 Neler doğrulandı (Aralık 2026)

- **Sürümler:** JDK 27'nin 15 Eylül 2026'da çıktığı ve JDK 25'ten sonraki ikinci LTS olmayan sürüm olduğu. JEP 491'in JDK 24'te, JEP 506'nın JDK 25'te kesinleştiği. Structured Concurrency'nin JDK 27'de 7. önizlemede olduğu. Spring Boot 4.1'in 10 Haziran 2026'da, 4.2.0'ın 19 Kasım 2026'da çıktığı. Spring Framework 7.1 referansının güncel kararlı dokümantasyon olduğu ve çekirdeğe `@Retryable` / `@ConcurrencyLimit` eklendiği. JUnit 6'nın Java 17 tabanlı olduğu. PostgreSQL 18'in güncel sürüm, 19'un Eylül 2026'da beta olduğu. OWASP Top 10:2025 listesi.
- **Baskılar ve içindekiler:** Core Java Vol. I 14. baskı (Java 25, bölüm ve alt bölüm numaraları). Core Java Vol. II 14. baskı (streams ve gatherers). Effective Java'nın güncel baskısının 3. baskı olduğu. DDIA 2. baskı (14 bölümün tamamı). Spring Start Here 2. baskı (erken erişimde tüm bölümler hazır, basımı Aralık 2026 sonu bekleniyor). Spring in Action 6. baskının Spring 5.3 / Boot 2.4'e dayandığı. Well-Grounded Java Developer 2. baskı (18 bölüm). Spring Security in Action 2. baskı (Böl. 1–6 ve 15–18). Khorikov (Part ve bölüm yapısı). High-Performance Java Persistence (17 bölüm, son güncelleme Temmuz 2024). Java Concurrency in Practice (bölümler). Troubleshooting Java 2. baskı (Böl. 5–11). Optimizing Cloud Native Java 2. baskı (2024, Böl. 4). Use The Index, Luke (bölümler). PostgreSQL dokümantasyonu (Böl. 11, 13, 14). Spring Framework IoC Container alt bölümleri ve Spring Boot Reference yapısı. A Short Guide to Hibernate 7 (7.4 sürümü). Fundamentals of Software Architecture 2. baskı (bölüm sırası). Release It! 2. baskı (Böl. 4–5). A Philosophy of Software Design 2. baskı. Learning DDD (part yapısı ve Böl. 2, 3, 10, 11, 13, 14). Software Engineering at Google (Böl. 9–15). Kafka: The Definitive Guide 2. baskı (Kasım 2021). Microservices Patterns 2. baskı (erken erişimde, basım tahmini 2027 ilkbaharı). Kleppmann'ın Cambridge dersleri. CMU 15-445 Fall 2025 videolarının kamuya açık olduğu. MIT 6.5840 Bahar 2026.

### 7.2 Doğrulanamayan veya tahmini ayrıntılar

- **Spring Start Here 2. baskı bölüm numaraları** doğrulanamadı. Müfredat 1. baskının numaralarını veriyor. Konu adlarına göre eşleştir.
- **Fundamentals of Software Architecture 2. baskı bölüm numaraları**, yazarın sitesindeki doğrulanmış bölüm sırasından çıkarıldı. Böl. 9, 11, 21, 26 ve 27 ayrıca doğrulandı.
- **Understanding Distributed Systems 2. baskı** içindekiler tablosu doğrulanamadı. Bu yüzden bölüm numarası değil konu ("dayanıklılık bölümleri") verildi.
- **A Short Guide to Hibernate 7** ve **Spring Data JPA Reference** için bölüm başlıkları değil konu adları verildi. Başlıklar sürümden sürüme değişebiliyor.
- **Spring Security in Action 2. baskı Part 3** (yetkilendirme) ve OAuth bölümlerinin tam numaraları doğrulanamadı.
- **Spring Academy'nin** güncel erişim koşulları ve kursların hangi Boot sürümüne göre hazırlandığı doğrulanamadı. Pro içeriğin eğitim e-postasıyla ücretsiz hâle gelmesi 2024 bilgisidir.
- **Kafka for Architects** (Manning, Ocak 2026) çıkmış durumda, ancak içeriği değerlendirilmedi.
- **Uzun ömürlü kaynaklar** (Pro Git, HPBN, MDN, RFC'ler, Zalando kılavuzları, Google SRE kitabı, 12factor.net, Marco Behler ve Vlad Mihalcea yazıları, Nygard'ın ADR yazısı, *Design Docs at Google*, klasik makaleler) ile **Effective Java'nın madde aralıkları** ve **JVM Specification'ın bölüm numaraları** bu oturumda yeniden açılıp kontrol edilmedi. Bu atıflar, kaynakların uzun süredir sabit olan yapısına dayanıyor.
- **Well-Grounded Java Developer Böl. 7'nin** GC ve JIT alt bölümlerine nasıl dağıldığı doğrulanmadı. Yalnızca bölüm başlığı doğrulandı.
- Kitaplardaki **saat tahminleri** sayfa sayılarına ve teknik okuma hızına dayalı yaklaşık değerler. İlk iki haftadan sonra kendi hızına göre kalibre et.

### 7.3 Bağlantılar

**Java ve JVM**
- Core Java Vol. I 14. baskı: https://www.informit.com/store/core-java-volumei-fundamentals-9780135558607
- dev.java öğreticileri: https://dev.java/learn/
- Java ve JVM spesifikasyonları: https://docs.oracle.com/javase/specs/
- JEP 444 / 491 / 506: https://openjdk.org/jeps/444 · https://openjdk.org/jeps/491 · https://openjdk.org/jeps/506
- JDK 25'e kadar entegre edilen JEP'ler: https://openjdk.org/projects/jdk/25/jeps-since-jdk-21
- Oracle GC Tuning Guide: https://docs.oracle.com/en/java/javase/25/gctuning/
- Java Concurrency in Practice içindekiler: https://jcip.net/contents.html
- JMH: https://github.com/openjdk/jmh · async-profiler: https://github.com/async-profiler/async-profiler

**Araçlar ve test**
- Pro Git: https://git-scm.com/book
- Maven kılavuzları: https://maven.apache.org/guides/
- MIT Missing Semester: https://missing.csail.mit.edu
- JUnit: https://docs.junit.org
- Testcontainers: https://testcontainers.com

**Ağ ve HTTP**
- High Performance Browser Networking: https://hpbn.co
- MDN HTTP: https://developer.mozilla.org/en-US/docs/Web/HTTP
- RFC 9110: https://www.rfc-editor.org/rfc/rfc9110 · RFC 9457: https://www.rfc-editor.org/rfc/rfc9457
- Zalando RESTful API Guidelines: https://opensource.zalando.com/restful-api-guidelines/
- Tomcat 11 HTTP Connector: https://tomcat.apache.org/tomcat-11.0-doc/config/http.html

**Spring**
- Spring Framework Reference: https://docs.spring.io/spring-framework/reference/
- Spring Boot Reference: https://docs.spring.io/spring-boot/reference/
- Spring Security Reference: https://docs.spring.io/spring-security/reference/
- Spring Data JPA Reference: https://docs.spring.io/spring-data/jpa/reference/
- Spring Framework 7 Resilience Features: https://docs.spring.io/spring-framework/reference/core/resilience.html
- Spring Academy: https://spring.academy
- Spring Start Here 2. baskı: https://www.manning.com/books/spring-start-here-second-edition

**Veri**
- Use The Index, Luke: https://use-the-index-luke.com
- PostgreSQL dokümantasyonu: https://www.postgresql.org/docs/current/
- Hibernate dokümantasyonu: https://hibernate.org/orm/documentation/
- High-Performance Java Persistence: https://leanpub.com/high-performance-java-persistence
- HikariCP *About Pool Sizing*: https://github.com/brettwooldridge/HikariCP/wiki/About-Pool-Sizing
- Marco Behler, @Transactional rehberi: https://www.marcobehler.com/guides/spring-transaction-management-transactional-in-depth
- DDIA 2. baskı: https://dataintensive.net
- CMU 15-445 Fall 2025: https://15445.courses.cs.cmu.edu/fall2025/
- Apache Kafka dokümantasyonu: https://kafka.apache.org/documentation/
- microservices.io desenleri: https://microservices.io/patterns/

**Güvenlik ve production**
- OWASP Top 10:2025: https://owasp.org/Top10/2025/
- OWASP Cheat Sheet Series: https://cheatsheetseries.owasp.org
- The Twelve-Factor App: https://12factor.net
- Docker dokümantasyonu: https://docs.docker.com/get-started/
- Kubernetes Concepts: https://kubernetes.io/docs/concepts/
- OpenTelemetry Concepts: https://opentelemetry.io/docs/concepts/

**Dağıtık sistemler, güvenilirlik ve mimari**
- Kleppmann, Cambridge Distributed Systems materyalleri: https://www.cl.cam.ac.uk/teaching/2122/ConcDisSys/materials.html
- MIT 6.5840: https://pdos.csail.mit.edu/6.824/
- Raft: https://raft.github.io
- Google SRE kitabı: https://sre.google/sre-book/table-of-contents/
- Software Engineering at Google: https://abseil.io/resources/swe-book
- A Philosophy of Software Design: https://web.stanford.edu/~ouster/cgi-bin/book.php
- Fundamentals of Software Architecture 2. baskı içindekiler: https://nealford.com/books/SAF2e.html
- C4 modeli: https://c4model.com
- Brendan Gregg, USE Method: https://www.brendangregg.com/usemethod.html
- Kamuya açık postmortem listesi: https://github.com/danluu/post-mortems
