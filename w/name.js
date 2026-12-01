/* Імʼя бренду з посилання: чисте, коротке, лише текст. Не вийшло — порожній рядок, і сторінка показує версію під нішу. */
export function cleanName(raw) {
  if (typeof raw !== 'string') return '';
  let s = raw.slice(0, 300).normalize('NFC');
  try { if (/%[0-9a-f]{2}/i.test(s)) s = decodeURIComponent(s); } catch (e) { s = s.replace(/%[0-9a-f]{2}|%/gi, ' '); }
  s = s.replace(/<[^>]*>?/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ');
  s = s.replace(/[\p{Cc}\p{Cf}\p{Co}\p{Cn}]/gu, ' ').replace(/[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}\u{FE0F}\u{20E3}]/gu, ' ');
  // посилання, пошта, ніки, телефони
  s = s.replace(/(?:https?:\/\/|www\.)\S+/gi, ' ').replace(/\S+@\S+|(^|\s)@\S+/g, ' ').replace(/\S+\.(?:com|ua|net|org|info|biz|shop|site|online|me|io|ru|cc|top|xyz)\b\S*/gi, ' ').replace(/\+?\d[\d\s()\-]{6,}\d/g, ' ');
  // «Назва | місто | послуги», «Назва — послуги», «Назва, місто»
  const letters = t => (t.match(/\p{L}/gu) || []).length;
  s = s.split(/[|•·\\;\n\r\t]|\s[-–—:/]\s|,\s/).map(t => t.trim()).find(t => letters(t) >= 2) || '';
  // ФОП із прізвищем — це людина, а не бренд: не показуємо
  if (/^\s*(?:фоп|фоп\.|флп|чп|сфг|fop)(?=\s|$)/iu.test(s)) { const q = s.match(/[«"“„](.+?)[»"”“]/u); s = q ? q[1] : ''; }
  s = s.replace(/^(?:(?:тов|пп|тзов|ооо|ип|прат|пат|кп|llc|ltd)\.?\s+)+/iu, '');
  const q = s.match(/^[«"“„']+(.+?)[»"”“']+$/u); if (q) s = q[1];
  s = s.replace(/[<>{}[\]`^~$*_=+#%|\\]/g, ' ').replace(/([!?.,'"«»-])\1+/g, '$1').replace(/\s+/g, ' ').trim().replace(/^[^\p{L}\p{N}«"]+|[^\p{L}\p{N}»"!?)]+$/gu, '');
  if (letters(s) < 2 || /^(?:undefined|null|none|nan|test|name|назва|без назви|n\/a)$/iu.test(s)) return '';
  // КАПС довший за 4 літери -> Звичайний; короткі абревіатури лишаємо
  if (s === s.toUpperCase() && letters(s) > 4) s = s.toLowerCase().replace(/(^|[\s«"(-])(\p{L})/gu, (m, a, b) => a + b.toUpperCase());
  if (s.length > 30) { const cut = s.slice(0, 31), k = cut.lastIndexOf(' '); s = (k > 8 ? cut.slice(0, k) : s.slice(0, 29) + '…').replace(/\s+(?:та|і|й|в|у|на|для|з|the|and|of)$/iu, ''); }
  if (s.split('«').length !== s.split('»').length) s = s.replace(/[«»]/g, '').trim();
  return s;
}
const NICHES = ['auto', 'beauty', 'clinic', 'food', 'shop', 'fitness'];
export const cleanNiche = n => { const k = String(n || '').toLowerCase(); return NICHES.includes(k) ? k : 'auto'; };
