// Kids page class picker. The form is a mock and sends nothing.
(() => {
const C = [
['Chozen Tigers', 'Ages 3 to 6. Karate made for the youngest beginners.', 'Tue 3:20 pm', 'Wed 6:30 pm', 'Thu 3:20 pm', 'Fri 3:20 pm', 'Sat 10:00 am'],
['Karate White Belt', 'Ages 7 and up with no experience.', 'Mon 3:20 pm', 'Tue 6:30 pm', 'Wed 6:30 pm', 'Thu 4:00 pm', 'Sat 10:00 am'],
['Kids Jiu Jitsu', 'Ground control and leverage instead of kicks and punches.', 'Mon 4:00 pm', 'Wed 5:00 pm', 'Fri 5:00 pm', 'Sat 10:00 am']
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
box.children[1].className = 'who';
return box;
}));
document.querySelectorAll('[data-choice]').forEach((e) => { e.textContent = state.cls ? state.cls + ', ' + state.time.replace(/ /g, '\u00a0') : 'Tap a time above, or we’ll help you choose'; });
const request = state.cls ? state.cls + ', ' + state.time : 'Help me choose, kids classes';
document.querySelector('[data-class]').value = request; document.querySelector('[data-request]').textContent = request;
$('sent').hidden = !state.sent; $('request').hidden = state.sent;
}
$('request').addEventListener('submit', (e) => { e.preventDefault(); state.sent = true; render(); });
render();
})();
