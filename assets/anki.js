// Anki için sekmeyle ayrılmış metin dosyası (Anki 2.1.54+ dosya başlıklarıyla).
// Her kartın GUID'i "<ders id>#k<sıra>"; aynı kartı yeniden içe aktarmak kopya üretmez, notu günceller.
// Bu yüzden derste kartların sırasını değiştirme, yeni kartı sona ekle.
window.Anki = {
  metin(dersler) {
    const temiz = y => String(y).replace(/[\t\r\n]+/g, ' ').trim();
    const satirlar = ['#separator:tab', '#html:true', '#guid column:1', '#tags column:4', '#deck:Backend maratonu'];
    for (const d of dersler) {
      const modul = (d.id.match(/^[a-z]+\d*/i) || ['ders'])[0].toUpperCase();
      (d.kartlar || []).forEach(([on, arka], i) => satirlar.push([`${d.id}#k${i + 1}`, temiz(on), temiz(arka), `backend-maratonu ${modul} ${d.id}`].join('\t')));
    }
    return satirlar.join('\n') + '\n';
  },
  indir(dosyaAdi, metin) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([metin], { type: 'text/plain;charset=utf-8' }));
    a.download = dosyaAdi; document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
};
