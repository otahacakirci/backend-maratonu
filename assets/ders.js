// Bütün derslerin ortak davranışı. Her dersin veri.js dosyası DERS({...}) çağırır:
// DERS({ id:'m0-01-...', olcutler:['...'], isinma:[['soru',['şık','şık'],dogruIndeks,'açıklama','kaynak ders id']], test:[['soru',['şık','şık'],dogruIndeks,'açıklama']], kartlar:[['ön','arka']] })
// Soru, şık, açıklama ve kart metinlerinde HTML kullanılabilir (<code> gibi); düz < ve & karakterlerini &lt; ve &amp; yaz.
// Kullanıcının yazdıkları, test puanları ve ölçüt işaretleri yalnızca tarayıcının localStorage'ında durur; repoya girmez.
window.DERS = ders => {
  const el = id => document.getElementById(id);
  const sakla = (k, v) => { try { if (v === undefined) return JSON.parse(localStorage.getItem(k)); localStorage.setItem(k, JSON.stringify(v)); } catch { return null; } };
  const kopyala = (dugme, metin) => {
    const eski = dugme.textContent, bitti = t => { dugme.textContent = t; setTimeout(() => dugme.textContent = eski, 1600); };
    navigator.clipboard.writeText(metin).then(() => bitti('Kopyalandı'), () => bitti('Kopyalanamadı'));
  };
  const duz = h => { const t = document.createElement('template'); t.innerHTML = h; return t.content.textContent.replace(/\s+/g, ' ').trim(); };
  const bugun = () => new Date().toLocaleDateString('tr-TR', { day: 'numeric', month: 'short', year: 'numeric' });

  // Formül varsa ($...$) ve sayfa KaTeX yüklediyse dizgiye çevir
  if (window.katex && document.body.hasAttribute('data-mat')) {
    const w = document.createTreeWalker(document.body, 4), l = [];
    while (w.nextNode()) if (w.currentNode.data.includes('$') && !w.currentNode.parentElement.closest('script,style,pre,code')) l.push(w.currentNode);
    for (const n of l) { const t = document.createElement('template'); t.innerHTML = n.data.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\$([^$]+)\$/g, (_, x) => katex.renderToString(x.replace(/&lt;/g, '<').replace(/&amp;/g, '&'), { throwOnError: false })); n.replaceWith(t.content); }
  }

  // Dar ekranda tablo hücrelerine başlık etiketi
  for (const t of document.querySelectorAll('table.stack')) for (const tr of t.tBodies[0].rows) [...tr.cells].forEach((c, i) => c.dataset.l = t.rows[0].cells[i].textContent);

  // <pre class="komut"> bloklarına Kopyala düğmesi. Yorum satırları da kopyalanır, kabukta zararsızdır.
  for (const p of document.querySelectorAll('pre.komut')) {
    const k = document.createElement('div'), b = document.createElement('button'); k.className = 'kp'; b.textContent = 'Kopyala';
    p.replaceWith(k); k.append(p, b); b.onclick = () => kopyala(b, p.textContent.trim());
  }

  // Yazı alanları: tahmin, vaka cevabı, bugünün sorusu. Yazmadan çözüm açılmaz.
  // Her alanın anahtarı başlığından gelir; ders sonradan düzenlense de yazdıkların kaybolmaz.
  const yazilar = sakla('yazi:' + ders.id) || {}, alanlar = [];
  const yazAlani = (anahtar, etiket, yerTutucu) => {
    const t = document.createElement('textarea'); t.className = 'yaz'; t.rows = 2; t.placeholder = yerTutucu; t.setAttribute('aria-label', etiket);
    t.value = yazilar[anahtar] || '';
    t.oninput = () => { yazilar[anahtar] = t.value; sakla('yazi:' + ders.id, yazilar); };
    alanlar.push([anahtar, etiket]); return t;
  };
  const kilitle = (det, t, uyari) => {
    if (!det) return;
    const not = document.createElement('p'); not.className = 'yaz-not'; not.hidden = true; not.textContent = uyari; det.before(not);
    det.querySelector('summary').addEventListener('click', e => {
      if (det.open || t.value.trim()) { not.hidden = true; return; }
      e.preventDefault(); not.hidden = false; t.focus();
    });
  };
  const sonrakiCozum = p => { for (let n = p.nextElementSibling; n; n = n.nextElementSibling) if (n.matches('details:not(.derin)')) return n; };
  document.querySelectorAll('.deney').forEach(d => {
    const ad = duz(d.querySelector('h4')?.innerHTML || 'Deney');
    [...d.querySelectorAll(':scope > p')].filter(p => /Önce tahmin et/.test(p.textContent)).forEach((p, i) => {
      const t = yazAlani(ad + (i ? ` (${i + 1})` : ''), `${ad} (tahminim)`, 'Tahminin ve kısaca nedeni. Bilmiyorsan "bilmiyorum, çünkü..." yaz.');
      p.after(t); kilitle(sonrakiCozum(t), t, 'Önce tahminini yaz. Yanlış tahmin, hiç tahmin etmemekten daha çok öğretir.');
    });
  });
  document.querySelectorAll('.kutu.vaka').forEach(v => {
    const ad = duz(v.querySelector('b')?.innerHTML || 'Vaka'), det = v.querySelector(':scope > details');
    const t = yazAlani('Vaka ' + ad, `Vaka ${ad} (cevabım)`, 'Cevabın ve gerekçesi.'); t.rows = 4;
    det ? det.before(t) : v.append(t); kilitle(det, t, 'Önce cevabını gerekçesiyle yaz, sonra çözümü aç.');
  });
  document.querySelectorAll('.kutu.gorev').forEach(g => {
    const ad = duz(g.querySelector('b')?.innerHTML || 'Görev'), det = g.querySelector(':scope > details');
    const t = yazAlani('Görev ' + ad, `${ad} (sonucum)`, 'Test önce kırmızı mıydı? Neyi değiştirince yeşile döndü, ne öğrendin?'); t.rows = 3;
    det ? det.before(t) : g.append(t); kilitle(det, t, 'Önce kendin dene ve sonucunu yaz, sonra örnek çözümü aç.');
  });
  if (el('soru')) {
    const lead = el('soru').querySelector('.lead'), t = yazAlani('Bugünün sorusu: ilk cevap', 'Bugünün sorusu: ilk cevabım', 'Bir iki cümleyle cevabın. Yanlış olması sorun değil.');
    lead.after(t);
  }
  if (el('soru-karsilastir')) {
    const k = el('soru-karsilastir'), ilk = document.createElement('div');
    ilk.className = 'kutu'; ilk.innerHTML = '<b>İlk cevabın</b><p class="mu"></p>';
    const goster = () => ilk.querySelector('p').textContent = (yazilar['Bugünün sorusu: ilk cevap'] || '').trim() || 'Başta bir şey yazmamışsın.';
    goster(); k.append(ilk, yazAlani('Bugünün sorusu: son cevap', 'Bugünün sorusu: şimdiki cevabım', 'Şimdi notlara bakmadan yeniden cevapla.'));
    k.addEventListener('focusin', goster);
  }
  if (el('yazi-kopyala')) el('yazi-kopyala').onclick = e => kopyala(e.target,
    `# ${document.title} (${bugun()})\n\n` + alanlar.filter(([a]) => (yazilar[a] || '').trim()).map(([a, e]) => `## ${e}\n${yazilar[a].trim()}`).join('\n\n'));

  // Çoktan seçmeli testler (ısınma ve ders testi). Şıklar her kurulumda karıştırılır;
  // doğru şıkkın yeri ya da uzunluğu ipucu vermesin. Biten her deneme tarihiyle saklanır.
  const sonuc = {};
  const testKur = (alan, sorular, anahtar, sifirla, gecmisAlani) => {
    if (!el(alan) || !(sorular || []).length) return;
    const k = 'puan:' + anahtar + ':' + ders.id, gecmis = () => sakla(k) || [];
    const gecmisYaz = () => { if (el(gecmisAlani)) el(gecmisAlani).textContent = gecmis().length ? 'Önceki denemeler: ' + gecmis().slice(-5).map(g => `${g.tarih} ${g.dogru}/${g.toplam}`).join(' · ') : ''; };
    let sira;
    const kur = () => {
      sonuc[anahtar] = { cevap: 0, dogru: 0, toplam: sorular.length };
      sira = sorular.map(([, o]) => { const s = o.map((_, j) => j); for (let i = s.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [s[i], s[j]] = [s[j], s[i]]; } return s; });
      el(alan).innerHTML = sorular.map(([s, o], i) => `<div class="soru" data-i="${i}"><p>${i + 1}. ${s}</p>${sira[i].map(j => `<button data-j="${j}">${o[j]}</button>`).join('')}<small hidden></small></div>`).join('');
      gecmisYaz();
    };
    el(alan).onclick = e => {
      const b = e.target.closest('button'), s = b && b.closest('.soru'); if (!b || s.dataset.bitti) return; s.dataset.bitti = 1;
      const [, , d, neden, kaynak] = sorular[s.dataset.i], t = +b.dataset.j === d, r = sonuc[anahtar]; r.cevap++; if (t) r.dogru++;
      s.querySelector(`button[data-j="${d}"]`).classList.add('dogru'); if (!t) b.classList.add('yanlis');
      const m = s.querySelector('small'); m.innerHTML = `<b>${t ? 'Doğru.' : 'Yanlış.'}</b> ${neden}${kaynak ? ` <a href="../${kaynak}/index.html">Dersine dön</a>` : ''}`; m.hidden = false;
      if (r.cevap === r.toplam) { sakla(k, [...gecmis(), { tarih: bugun(), zaman: Date.now(), dogru: r.dogru, toplam: r.toplam }]); gecmisYaz(); }
    };
    kur(); if (el(sifirla)) el(sifirla).onclick = kur;
  };
  testKur('isinma-alani', ders.isinma, 'isinma', 'isinma-sifirla', 'isinma-gecmis');
  testKur('test-alani', ders.test, 'test', 'test-sifirla', 'test-gecmis');

  // Çıkış ölçütleri: kırmızı, sarı, yeşil
  if (el('olcut-alani')) {
    const ad = ['Kırmızı', 'Sarı', 'Yeşil'], k = 'olcut:' + ders.id, d = sakla(k) || {};
    el('olcut-alani').innerHTML = ders.olcutler.map((o, i) => `<div class="olcut"><span>${o}</span><div data-i="${i}">${ad.map((a, j) => `<button data-j="${j}" aria-pressed="${d[i] === j}">${a}</button>`).join('')}</div></div>`).join('');
    el('olcut-alani').onclick = e => { const b = e.target.closest('button'); if (!b) return; const s = b.parentElement; d[s.dataset.i] = +b.dataset.j; for (const x of s.children) x.setAttribute('aria-pressed', x === b); sakla(k, d); };
    if (el('ozet-kopyala')) el('ozet-kopyala').onclick = e => {
      const satir = (ad2, r) => r && r.cevap ? ` ${ad2}: ${r.cevap} soruda ${r.dogru} doğru.` : '';
      kopyala(e.target, `${document.title} dersini çalıştım.${satir('Isınma', sonuc.isinma)}${satir('Test', sonuc.test)}\n` + ders.olcutler.map((o, i) => `- ${ad[d[i]] || 'İşaretlenmedi'}: ${duz(o)}`).join('\n'));
    };
  }

  // Anki kartları: ekranda aç-kapa, indirilebilir Anki dosyası (assets/anki.js)
  if (el('kart-alani')) {
    el('kart-alani').innerHTML = ders.kartlar.map(([o, a]) => `<details><summary><span>${o}</span></summary><div><p>${a}</p></div></details>`).join('');
    if (el('kart-indir') && window.Anki) el('kart-indir').onclick = () => Anki.indir(`${ders.id}-anki.txt`, Anki.metin([ders]));
  }
};
