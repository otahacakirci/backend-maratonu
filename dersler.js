// Ana sayfanın okuduğu kayıt. Kesme işareti içeren metni çift tırnakla yaz. Yeni ders, DERSLER dizisinin SONUNA eklenir.
window.MODULLER = [
  { kod: 'M0', ad: 'Araçlar', hafta: 1, sure: 1 },
  { kod: 'M1', ad: 'Java dili', hafta: 2, sure: 4 },
  { kod: 'M2', ad: 'Test temelleri', hafta: 6, sure: 1 },
  { kod: 'M3', ad: 'JVM çalışma zamanı', hafta: 7, sure: 2 },
  { kod: 'M4', ad: 'Eşzamanlılık', hafta: 9, sure: 3 },
  { kod: 'M5', ad: 'Ağ, HTTP, API tasarımı', hafta: 12, sure: 2 },
  { kod: 'KA', ad: 'Kontrol noktası A', hafta: 14, sure: 1 },
  { kod: 'M6', ad: 'Spring Core, Boot, MVC', hafta: 15, sure: 4 },
  { kod: 'M7', ad: "Veri ve transaction'lar", hafta: 19, sure: 4 },
  { kod: 'M8', ad: 'Test stratejisi', hafta: 23, sure: 1 },
  { kod: 'M9', ad: 'Güvenlik ve production', hafta: 24, sure: 2 },
  { kod: 'KB', ad: 'Kontrol noktası B', hafta: 26, sure: 1 }
];
window.DERSLER = [
  { id: 'm0-01-git-temelleri-ve-dallar', modul: 'M0', ad: 'Git temelleri, dallar ve rebase', ozet: "Commit'in içi, dal ve üç yönlü merge, rebase'in paylaşılan dalda bozduğu şey, kayıp commit'i kurtarma", kaynak: 'Pro Git, Böl. 2 ve 3', dakika: 120, tarih: '2026-12-16' },
  { id: 'm0-02-reset-ve-maven', modul: 'M0', ad: 'Reset, Git nesneleri, Maven lifecycle ve POM', ozet: "Üç ağaç ve reset'in üç adımı, .git/objects içindeki nesneler, phase ile goal farkı, effective POM", kaynak: 'Pro Git 7.7 ve 10.1–10.3, Maven kılavuzları', dakika: 145, tarih: '2026-12-16' }
];
