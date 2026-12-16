// Tarayıcıda çalışan küçük Git modeli: komut yaz, commit grafiğinin nasıl değiştiğini gör.
// Kullanım: GitGrafik(eleman, [{ ad, kur:['commit','switch -c x'], ipucu, dene:['merge x'] }])
// Desteklenen: commit, branch [-d|-D] x, switch [-c] x, checkout [-b] x, merge x, rebase x, reset --hard <dal|HEAD~n>
// Gerçek Git değildir; çakışma, index ve working tree modellenmez.
window.GitGrafik = (kok, senaryolar) => {
  let c, ref, head, harf, son, gecmis;
  const hash = () => Array.from({ length: 4 }, () => '0123456789abcdef'[Math.random() * 16 | 0]).join('');
  const atalar = id => { const s = new Set(), y = [id]; while (y.length) { const i = y.pop(); if (i === undefined || s.has(i)) continue; s.add(i); y.push(...c[i].p); } return s; };
  const uc = () => ref[head].id;
  const ekle = (p, ad, yama, serit) => {
    const x = p.length ? 1 + Math.max(...p.map(i => c[i].x)) : 0; let l = serit; while (c.some(k => k.x === x && k.l === l)) l++;
    c.push({ p, ad, yama, x, l, h: hash() }); return c.length - 1;
  };
  const dalAc = (ad, id) => { if (ref[ad]) throw `fatal: '${ad}' adında bir dal zaten var.`; if (!/^[\w./-]+$/.test(ad || '')) throw 'Dal adı yaz.'; ref[ad] = { id, l: 1 + Math.max(...Object.values(ref).map(r => r.l)) }; };
  const coz = ad => { if (ref[ad]) return ref[ad].id; const m = /^HEAD(?:~(\d*))?$/.exec(ad || ''); if (!m) throw `fatal: '${ad || ''}' bulunamadı.`; let i = uc(); for (let n = ad.includes('~') ? +(m[1] || 1) : 0; n--;) { i = c[i].p[0]; if (i === undefined) throw 'fatal: o kadar geride commit yok.'; } return i; };
  const K = {
    commit() { const a = harf(); const eski = uc(); ref[head].id = ekle([eski], a, a, ref[head].l); return `Yeni commit ${a}. Yalnızca HEAD'in gösterdiği dal (<b>${head}</b>) ilerledi.`; },
    branch([a, b]) { if (a === '-d' || a === '-D') { if (!ref[b]) throw `error: '${b}' dalı yok.`; if (b === head) throw 'error: üzerinde bulunduğun dalı silemezsin.'; if (a === '-d' && !atalar(uc()).has(ref[b].id)) throw `error: '${b}' dalı tam birleştirilmemiş. Yine de silmek için -D kullan.`; delete ref[b]; return `<b>${b}</b> işaretçisi silindi. Başka bir dal o commit'lere ulaşıyorsa hiçbir şey kaybolmaz.`; } dalAc(a, uc()); return `<b>${a}</b> adında yeni bir işaretçi oluştu. Hiçbir dosya kopyalanmadı, HEAD hâlâ <b>${head}</b> üzerinde.`; },
    switch([a, b]) { if (a === '-c' || a === '-b') { dalAc(b, uc()); head = b; return `<b>${b}</b> oluşturuldu ve HEAD oraya geçti.`; } if (!ref[a]) throw `fatal: geçersiz dal: ${a || ''}`; head = a; return `HEAD artık <b>${a}</b> dalını gösteriyor.`; },
    merge([a]) {
      const h = coz(a), u = uc(); if (atalar(u).has(h)) return 'Already up to date. Bu dalda olup sende olmayan bir şey yok.';
      if (atalar(h).has(u)) { ref[head].id = h; return `<b>Fast-forward.</b> ${head}, ${a} dalının atasıydı. Yalnızca işaretçi ilerledi, yeni commit oluşmadı.`; }
      ref[head].id = ekle([u, h], 'M', null, ref[head].l); return `<b>Merge commit'i.</b> Tarihler ayrıldığı için iki ebeveynli yeni bir commit oluştu. Eski commit'lerin hiçbiri değişmedi.`;
    },
    rebase([a]) {
      const h = coz(a), u = uc(), hA = atalar(h); if (atalar(u).has(h)) return 'Zaten bu dalın üzerindesin, yapılacak bir şey yok.';
      if (hA.has(u)) { ref[head].id = h; return 'Sende fazladan commit yoktu, işaretçi ileri alındı.'; }
      const var_ = new Set([...hA].filter(i => !atalar(u).has(i)).map(i => c[i].yama)); const is = [...atalar(u)].filter(i => !hA.has(i) && c[i].p.length < 2).sort((x, y) => c[x].x - c[y].x);
      let t = h, atla = []; for (const i of is) { if (var_.has(c[i].yama)) { atla.push(c[i].ad); continue; } t = ekle([t], c[i].ad + '′', c[i].yama, ref[head].l); }
      ref[head].id = t; return `<b>${is.length - atla.length} commit yeniden yazıldı.</b> Hash'leri farklı, yani bunlar yeni commit'ler.` + (atla.length ? ` ${atla.join(', ')} atlandı, çünkü aynı yama hedefte zaten var.` : ' Hiçbir dalın göstermediği eskileri soluk görünüyor.');
    },
    reset([a, b]) { if (a !== '--hard') throw 'Bu modelde yalnızca reset --hard var.'; ref[head].id = coz(b); return `<b>${head}</b> işaretçisi taşındı. HEAD aynı dalda kaldı.`; }
  };
  K.checkout = K.switch;
  const calistir = satir => {
    const [k, ...a] = satir.trim().replace(/^\$?\s*git\s+/, '').split(/\s+/); if (!Object.hasOwn(K, k)) throw `'${k}' bu modelde yok. Desteklenenler: ${Object.keys(K).join(', ')}.`; return K[k](a);
  };
  const kacis = s => s.replace(/&(?!lt;)/g, '&amp;').replace(/<(?!\/?b>)/g, '&lt;');
  const ciz = () => {
    const DX = 112, DY = 108, X = k => 56 + k.x * DX, Y = k => 78 + k.l * DY, canli = new Set(Object.values(ref).flatMap(r => [...atalar(r.id)]));
    const ust = {}; for (const [ad, r] of Object.entries(ref)) (ust[r.id] ||= []).push(ad);
    let W = 0; const H = Math.max(...c.map(Y)) + 52, op = i => canli.has(i) ? 1 : .32;
    const cizgi = c.map((k, i) => k.p.map(j => `<path d="M${X(c[j])} ${Y(c[j])}C${X(c[j]) + 46} ${Y(c[j])} ${X(k) - 46} ${Y(k)} ${X(k)} ${Y(k)}" fill="none" stroke="var(--mut)" stroke-width="2.5" opacity="${op(i)}"/>`).join('')).join('');
    const nokta = c.map((k, i) => `<g opacity="${op(i)}"><circle cx="${X(k)}" cy="${Y(k)}" r="19" fill="${i === son ? 'var(--p)' : 'var(--c2)'}" stroke="var(--bg)" stroke-width="3"/><text x="${X(k)}" y="${Y(k) + 6}" text-anchor="middle" font-size="16" font-weight="700" style="${i === son ? 'fill:var(--bg)' : ''}">${k.ad}</text><text x="${X(k)}" y="${Y(k) + 37}" text-anchor="middle" font-size="13" style="fill:var(--mut)">${k.h}</text></g>`).join('');
    const etiket = Object.entries(ust).map(([id, adlar]) => adlar.sort(a => a === head ? 1 : -1).map((ad, n) => { const h = ad === head, t = h ? 'HEAD → ' + ad : ad, w = t.length * 8.2 + 18, x = Math.max(6, X(c[id]) - w / 2), y = Y(c[id]) - 50 - n * 25; W = Math.max(W, x + w); return `<rect x="${x}" y="${y}" width="${w}" height="22" rx="11" fill="${h ? 'var(--ink)' : 'var(--c2)'}"/><text x="${x + w / 2}" y="${y + 15.5}" text-anchor="middle" font-size="13" font-weight="600" style="${h ? 'fill:var(--bg)' : ''}">${ad === head ? t : ad}</text>`; }).join('')).join('');
    W = Math.max(W, ...c.map(k => X(k) + 30)) + 16; const yuk = Math.max(...Object.values(ust).map(a => a.length)) > 2 ? 30 : 0;
    const k = kok.querySelector('.gg-c'); k.innerHTML = `<svg width="${W}" height="${H + yuk}" viewBox="0 ${-yuk} ${W} ${H + yuk}" role="img" aria-label="Commit grafiği. ${Object.entries(ref).map(([a, r]) => a + ' ' + c[r.id].ad).join(', ')}">${cizgi}${nokta}${etiket}</svg>`; k.scrollLeft = 1e5;
  };
  const yaz = h => kok.querySelector('p').innerHTML = kacis(h);
  const ac = n => {
    c = []; ref = {}; head = 'main'; son = -1; gecmis = []; let s = 0; harf = () => { const h = 'ABCDEFGHIJKLNOPRSTUVYZ'; return h[s % h.length] + (s++ >= h.length ? 2 : ''); };
    ref.main = { id: ekle([], harf(), 'A', 0), l: 0 }; for (const k of senaryolar[n].kur) calistir(k); ciz(); yaz(senaryolar[n].ipucu);
    [...kok.querySelectorAll('.sec button')].forEach((b, i) => b.setAttribute('aria-pressed', i === n)); kok.dataset.n = n;
    kok.querySelector('.oneri').innerHTML = senaryolar[n].dene.map(d => `<button type="button">${d}</button>`).join('') + '<button type="button" data-geri>Geri al</button><button type="button" data-bas>Baştan</button>';
  };
  const dene = satir => {
    const yedek = JSON.stringify([c, ref, head]), once = c.length; try { const m = calistir(satir); gecmis.push(yedek); son = c.length > once ? c.length - 1 : -1; ciz(); yaz(m); } catch (e) { if (typeof e !== 'string') throw e; yaz(e); }
  };
  kok.classList.add('gg');
  kok.innerHTML = `<div class="bar sec">${senaryolar.map(s => `<button type="button">${s.ad}</button>`).join('')}</div><div class="gg-c"></div><p aria-live="polite"></p><form><input type="text" aria-label="Git komutu" placeholder="git commit" autocomplete="off" autocapitalize="off" spellcheck="false"><button class="ana">Çalıştır</button></form><div class="bar oneri"></div>`;
  kok.querySelector('.sec').onclick = e => { const b = e.target.closest('button'); if (b) ac([...b.parentElement.children].indexOf(b)); };
  kok.querySelector('.oneri').onclick = e => { const b = e.target.closest('button'); if (!b) return; if ('bas' in b.dataset) return ac(+kok.dataset.n); if ('geri' in b.dataset) { if (!gecmis.length) return yaz('Geri alınacak bir şey yok.'); [c, ref, head] = JSON.parse(gecmis.pop()); son = -1; ciz(); return yaz('Son komut geri alındı. (Bu düğme modele özel, Git komutu değil.)'); } dene(b.textContent); };
  kok.querySelector('form').onsubmit = e => { e.preventDefault(); const i = kok.querySelector('input'); if (i.value.trim()) dene(i.value); i.value = ''; };
  ac(0);
  return { calistir: dene, durum: () => ({ c, ref, head }) };
};
