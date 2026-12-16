// Dersin test, ısınma, kart ve ölçüt verisi. Ders sayfası ve tekrar sayfası okur.
DERS({
  id: 'm0-01-git-temelleri-ve-dallar',
  olcutler: [
    'Rebase\'in commit\'lere ne yaptığını ve hash\'in neden değiştiğini açıklayabiliyorum.',
    'Paylaşılan bir dalı rebase etmenin arkadaşımın deposunda ne bozduğunu anlatabiliyorum.',
    'Bir merge\'in fast-forward mı olacağını, merge commit\'i mi üreteceğini önceden söyleyebiliyorum.',
    'Working tree, index ve HEAD commit\'ini ayırt edip <code>git diff</code> ile <code>git diff --staged</code> farkını biliyorum.',
    '<code>fetch</code> ile <code>pull</code> farkını ve <code>origin/main</code>\'in ne olduğunu biliyorum.',
    'Commit, tree ve blob\'un ne tuttuğunu ve eski bir commit\'i değiştirmenin sonrakileri neden değiştirdiğini açıklayabiliyorum.',
    'Üç yönlü merge\'de ortak atanın neden gerektiğini bir örnekle gösterebiliyorum.',
    'Kaybolmuş görünen bir commit\'i reflog ile kurtarabiliyorum.'
  ],
  test: [
    ['<code>git add</code> sonrasında dosyayı yeniden değiştirdin ve <code>git commit</code> yaptın. Commit\'te ne var?', ['Dosyanın son hâli', 'Add edildiği andaki hâli', 'İki hâli de', 'Hiçbiri, commit reddedilir'], 1, 'Commit index\'ten alınır. Index\'te add anındaki içerik duruyor.'],
    ['<code>git diff</code> boş çıktı verdi. Kesin olarak ne söyleyebilirsin?', ['Son commit\'ten beri hiçbir dosyada değişiklik yapılmadı', 'Takip edilen dosyalarda add edilmemiş değişiklik yok', 'Commit edilecek bir şey yok', 'Sunucuyla aynı durumdasın'], 1, 'Düz <code>diff</code>, working tree ile index\'i karşılaştırır. Her şeyi add ettiysen de boş çıkar; onları <code>--staged</code> gösterir.'],
    ['Yeni bir dal açmak neden anlık sürer?', ['Dosyalar arka planda, sen çalışmaya devam ederken kopyalanır', 'Yalnızca bir hash içeren küçük bir dosya yazılır', 'Git dosyaları sıkıştırır', 'Dal ilk commit\'te oluşur'], 1, 'Dal bir işaretçidir. Geçmişe, gösterdiği commit\'in ebeveynleri üzerinden ulaşılır.'],
    ['<code>main</code> dalındasın ve <code>main</code>, <code>ozellik</code>\'in atası. <code>git merge ozellik</code> ne yapar?', ['İki ebeveynli commit üretir', '<code>ozellik</code>\'in commit\'lerini yeniden yazar', '<code>main</code> işaretçisini ileri alır', 'Conflict verir'], 2, 'Ayrışma yok, o hâlde birleştirilecek bir şey de yok: fast-forward.'],
    ['Rebase sonrasında commit hash\'leri neden değişir?', ['Git rastgele yeni hash verir', 'Yamalar yeniden uygulanırken dosya içerikleri de değişir', 'Ebeveyn değişir ve ebeveyn hash\'in hesabına girer', 'Yazar bilgisi silinir'], 2, 'Hash; dosya ağacı, ebeveyn, yazar, tarih ve mesajdan hesaplanır.'],
    ['Aynı iki dalı (conflict olmadan) bir kez merge, bir kez rebase ile birleştirdin. Fark nerede?', ['Dosyaların son hâlinde', 'Yalnızca tarihte', 'İkisinde de', 'Hiçbir yerde'], 1, 'Deney 6\'da iki sonucun ağaç hash\'i aynı çıktı.'],
    ['Arkadaşın, üzerine iş yaptığın dalı rebase edip force push yaptı. Düz merge ile pull edersen ne olur?', ['Senin commit\'lerin silinir', 'Aynı değişiklik tarihte iki farklı commit olarak görünür', 'Git aynı yamayı tanır ve eski commit\'leri kendiliğinden atar', 'Pull her zaman reddedilir'], 1, 'Eski commit sende, yenisi sunucuda. Merge ikisini de tarihe katar. <code>git pull --rebase</code> çoğu zaman temizler.'],
    ['<code>git fetch</code> çalıştırdın. Hangisi değişmiş olabilir?', ['Working tree\'deki dosyalar', 'Yerel <code>main</code> dalın', '<code>origin/main</code> yer imi', 'Index'], 2, 'Fetch yalnızca indirir ve uzak takip dallarını günceller.'],
    ['On commit\'lik tarihte 4. commit\'in mesajını değiştirdin. Kaç commit\'in hash\'i değişir?', ['Yalnızca 4.', '4. ile 10. arasındakilerin hepsi', 'Hiçbiri, çünkü dosya içerikleri aynı kaldı', 'On commit\'in hepsi'], 1, 'Her commit ebeveyninin hash\'ini içerir, değişiklik ileriye doğru yayılır. İlk üçü bundan etkilenmez.'],
    ['Ortak atada ve senin dalında satır aynı, öteki dalda farklı. Üç yönlü merge ne yapar?', ['Conflict verir', 'Senin dalındaki hâli korur', 'Öteki dalın hâlini alır', 'Satırı siler'], 2, 'Değiştiren tek taraf o. Ortak ata olmasaydı Git bunu bilemezdi.']
  ],
  kartlar: [
    ['Paylaşılan bir dalı rebase edip force push yaparsan ekip arkadaşının deposunda ne bozulur?', 'Onun commit\'leri terk ettiğin eski commit\'lerin üstündedir. Merge ile pull ederse aynı değişiklik iki farklı hash\'le tarihe girer; push\'larsa eski commit\'ler herkese geri döner.'],
    ['Değişiklik ve mesaj aynı kaldığı hâlde rebase neden farklı hash üretir?', 'Çünkü hash\'e ebeveyn commit de girer ve rebase ebeveyni değiştirir. Commit taşınmaz, kopyası yazılır.'],
    ['Git\'te dal açmak neden bedavadır?', 'Dal, tek bir commit hash\'i tutan bir dosyadır. Dosyalar kopyalanmaz; geçmişe ebeveyn zinciriyle ulaşılır.'],
    ['Üç yönlü merge neden ortak ataya ihtiyaç duyar?', 'İki uç farklıysa hangisinin değiştiğini ancak önceki hâle bakarak anlayabilir.'],
    ['<code>git status</code> "up to date" diyor ama sunucuda yeni commit var. Nasıl olur?', 'Karşılaştırma <code>origin/main</code> yer imiyle yapılır. O da yalnızca fetch, pull ya da push sırasında güncellenir.'],
    ['Her commit tam bir fotoğrafsa depo neden hızla şişmez?', 'Tree yalnızca blob hash\'lerini tutar. Değişmeyen dosya için eski blob yeniden gösterilir, içerik bir daha saklanmaz.'],
    ['Rebase sırasındaki conflict\'te HEAD tarafında neden kendi değişikliğin değil, karşı dalınki görünür?', 'Rebase önce hedef dalın ucuna geçer, sonra senin commit\'lerini oraya uygular. O an HEAD hedef daldadır.']
  ]
});
