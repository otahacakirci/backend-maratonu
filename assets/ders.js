// Bütün derslerin ortak davranışı. Her ders sayfası en sonda DERS({...}) çağırır:
// DERS({ id:'m0-01-...', olcutler:['...'], test:[['soru',['şık','şık'],dogruIndeks,'açıklama']], kartlar:[['ön','arka']] })
// Soru, şık, açıklama ve kart metinlerinde HTML kullanılabilir (<code> gibi); düz < ve & karakterlerini &lt; ve &amp; yaz.
window.DERS = ders => {
  const el = id => document.getElementById(id);
  const sakla = (k, v) => { try { if (v === undefined) return JSON.parse(localStorage.getItem(k)); localStorage.setItem(k, JSON.stringify(v)); } catch { return null; } };
  const kopyala = (dugme, metin) => {
    const eski = dugme.textContent, bitti = t => { dugme.textContent = t; setTimeout(() => dugme.textContent = eski, 1600); };
    navigator.clipboard.writeText(metin).then(() => bitti('Kopyalandı'), () => bitti('Kopyalanamadı'));
  };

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

  // Çıkış ölçütleri: kırmızı, sarı, yeşil
  if (el('olcut-alani')) {
    const ad = ['Kırmızı', 'Sarı', 'Yeşil'], k = 'olcut:' + ders.id, d = sakla(k) || {};
    el('olcut-alani').innerHTML = ders.olcutler.map((o, i) => `<div class="olcut"><span>${o}</span><div data-i="${i}">${ad.map((a, j) => `<button data-j="${j}" aria-pressed="${d[i] === j}">${a}</button>`).join('')}</div></div>`).join('');
    el('olcut-alani').onclick = e => { const b = e.target.closest('button'); if (!b) return; const s = b.parentElement; d[s.dataset.i] = +b.dataset.j; for (const x of s.children) x.setAttribute('aria-pressed', x === b); sakla(k, d); };
    if (el('ozet-kopyala')) el('ozet-kopyala').onclick = e => {
      const duz = h => { const t = document.createElement('template'); t.innerHTML = h; return t.content.textContent; };
      kopyala(e.target, `${document.title} dersini çalıştım. Testte ${cevap} soruda ${dogru} doğru.\n` + ders.olcutler.map((o, i) => `- ${ad[d[i]] || 'İşaretlenmedi'}: ${duz(o)}`).join('\n'));
    };
  }

  // Test
  let cevap = 0, dogru = 0;
  if (el('test-alani')) {
    const kur = () => { cevap = dogru = 0; el('test-alani').innerHTML = ders.test.map(([s, o], i) => `<div class="soru" data-i="${i}"><p>${i + 1}. ${s}</p>${o.map((x, j) => `<button data-j="${j}">${x}</button>`).join('')}<small hidden></small></div>`).join(''); };
    el('test-alani').onclick = e => {
      const b = e.target.closest('button'), s = b && b.closest('.soru'); if (!b || s.dataset.bitti) return; s.dataset.bitti = 1;
      const [, , d, neden] = ders.test[s.dataset.i], t = +b.dataset.j === d; cevap++; if (t) dogru++;
      s.querySelectorAll('button')[d].classList.add('dogru'); if (!t) b.classList.add('yanlis');
      const m = s.querySelector('small'); m.innerHTML = `<b>${t ? 'Doğru.' : 'Yanlış.'}</b> ${neden}`; m.hidden = false;
    };
    kur(); if (el('test-sifirla')) el('test-sifirla').onclick = kur;
  }

  // Anki kartları: ekranda aç-kapa, panoya sekmeyle ayrılmış metin
  if (el('kart-alani')) {
    el('kart-alani').innerHTML = ders.kartlar.map(([o, a]) => `<details><summary><span>${o}</span></summary><div><p>${a}</p></div></details>`).join('');
    if (el('kart-kopyala')) el('kart-kopyala').onclick = e => kopyala(e.target, ders.kartlar.map(x => x.map(y => y.replace(/\s+/g, ' ')).join('\t')).join('\n'));
  }
};
