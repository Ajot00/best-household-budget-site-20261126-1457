export const money = value => new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(value);
export const shortMoney = value => '$'+Number(value).toLocaleString('en-US');
export const dateLabel = value => new Intl.DateTimeFormat('en-US',{month:'short',day:'numeric'}).format(new Date(value+'T12:00:00'));
export const escapeHTML = value => String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// Stable month-day labels avoid timezone shifts when the browser is outside the household locale.
export const inputDate = value => String(value).slice(0,10);
