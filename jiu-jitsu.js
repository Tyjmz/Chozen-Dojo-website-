// Jiu Jitsu page class picker. The form is a mock and sends nothing.
(() => {
const C = [
['Adult Jiu Jitsu', 'Beginners and experienced students train together.', 'Mon 6:30 pm', 'Tue 8:00 pm', 'Wed 7:00 pm', 'Fri 7:00 pm', 'Sat 10:00 am'],
['Kids Jiu Jitsu', 'A separate class for younger students.', 'Mon 4:00 pm', 'Wed 5:00 pm', 'Fri 5:00 pm', 'Sat 10:00 am']
];
const state = { cls: '', time: '', sent: false };
const $ = (id) => document.getElementById(id);
const make = (tag, css, text) => { const e = document.createElement(tag); e.style.cssText = css; if (text) e.textContent = text; return e; };
function render() {
$('classes').replaceChildren(...C.map(([name, who, ...times]) => {
const box = make('div', 'flex: 1 1 280px; min-width: 0; border-top: 2px solid #0b0b0c; padding-top: 18px'), list = make('div', 'display: flex; flex-wrap: wrap; gap: 8px');
list.append(...times.map((t) => {
const on = state.cls === name && state.time === t;
const b = make('button', 'min-height: 48px; padding: 6px 13px; border: 0; cursor: pointer; font: 600 16px/1.2 Archivo, Arial, sans-serif; background: ' + (on ? '#0b0b0c' : '#ffffff') + '; color: ' + (on ? '#ffffff' : '#0b0b0c'), t);
b.type = 'button'; b.setAttribute('aria-pressed', on);
b.addEventListener('click', () => { state.cls = name; state.time = t; state.sent = false; render(); $('classes').querySelector('[aria-pressed=true]').focus(); });
return b;
}));
box.append(make('h3', 'margin: 0; font-weight: 800; font-stretch: 112%; font-size: 27px; line-height: 1.1', name), make('p', 'margin: 8px 0 16px', who), list);
return box;
}));
document.querySelectorAll('[data-choice]').forEach((e) => { e.textContent = state.cls ? state.cls + ', ' + state.time.replace(/ /g, '\u00a0') : 'Tap a time above, or we’ll help you choose'; });
const request = state.cls ? state.cls + ', ' + state.time : 'Help me choose, Jiu Jitsu';
document.querySelector('[data-class]').value = request; document.querySelector('[data-request]').textContent = request;
$('sent').hidden = !state.sent; $('request').hidden = state.sent;
}
$('request').addEventListener('submit', (e) => { e.preventDefault(); state.sent = true; render(); });
render();
})();
