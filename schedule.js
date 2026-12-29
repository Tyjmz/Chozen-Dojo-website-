// Class picker: choose an age group, then a class time. The form is a mock and sends nothing.
(() => {
const bjjA = ['Adult Jiu Jitsu', 'Mon 6:30 pm', 'Tue 8:00 pm', 'Wed 7:00 pm', 'Fri 7:00 pm', 'Sat 10:00 am'];
const kbjj = ['Kids Jiu Jitsu', 'Mon 4:00 pm', 'Wed 5:00 pm', 'Fri 5:00 pm', 'Sat 10:00 am'];
const kar = ['Teen and Adult Karate', 'Tue 7:15 pm', 'Wed 7:15 pm'];
const D = {
tiny: [['Chozen Tigers', 'Tue 3:20 pm', 'Wed 6:30 pm', 'Thu 3:20 pm', 'Fri 3:20 pm', 'Sat 10:00 am']],
kid: [['Karate White Belt', 'Mon 3:20 pm', 'Tue 6:30 pm', 'Wed 6:30 pm', 'Thu 4:00 pm', 'Sat 10:00 am'], kbjj],
teen: [kar, ['Teen Krav Maga', 'Mon 5:00 pm', 'Wed 5:50 pm', 'Thu 6:30 pm', 'Sat 9:00 am']],
adult: [kar, bjjA, ['Adult Krav Maga', 'Mon 7:00 pm', 'Tue 9:00 am', 'Tue 7:00 pm', 'Thu 9:00 am', 'Thu 7:00 pm', 'Sat 9:00 am'], ['Kickboxing', 'Tue 8:00 pm', 'Thu 8:00 pm']],
senior: [['Senior Krav Maga', 'Wed 9:00 am', 'Fri 9:00 am']]
};
const L = [['tiny', 'Ages 3 to 6'], ['kid', 'Ages 7 to 11'], ['teen', 'Teens'], ['adult', 'Adults'], ['senior', 'Seniors']];
const state = { age: 'kid', cls: '', time: '', sent: false };
const $ = (id) => document.getElementById(id);
function button(label, on, css, pick) {
const b = document.createElement('button');
b.type = 'button'; b.textContent = label; b.setAttribute('aria-pressed', on); b.style.cssText = css;
b.addEventListener('click', () => {
const box = b.closest('#ages') ? '#ages' : '#classes', at = [...document.querySelectorAll(box + ' button')].indexOf(b);
pick(); state.sent = false; render();
document.querySelectorAll(box + ' button')[at].focus();
});
return b;
}
function render() {
$('ages').replaceChildren(...L.map(([k, label]) => { const on = state.age === k; return button(label, on, 'flex: 1 1 130px; min-height: 56px; border: 2px solid #ffffff; margin: 0 -2px -2px 0; font: 700 17px Archivo, Arial, sans-serif; cursor: pointer; background: ' + (on ? '#399be1' : '#0b0b0c') + '; color: ' + (on ? '#0b0b0c' : '#ffffff'), () => { state.age = k; state.cls = state.time = ''; }); }));
$('classes').replaceChildren(...D[state.age].map(([name, ...times]) => {
const row = document.createElement('div'), h = document.createElement('h3'), list = document.createElement('div');
row.style.cssText = 'display: flex; flex-wrap: wrap; gap: 14px 32px; align-items: center; padding: 20px 0; border-top: 1px solid #55585c';
h.style.cssText = 'flex: 1 1 240px; margin: 0; font-weight: 700; font-size: 23px; line-height: 1.15'; h.textContent = name;
list.style.cssText = 'flex: 2.4 1 420px; min-width: 0; display: flex; flex-wrap: wrap; gap: 10px';
list.append(...times.map((t) => { const on = state.cls === name && state.time === t; return button(t, on, 'min-height: 52px; padding: 6px 14px; border: 0; cursor: pointer; font: 600 16px/1.2 Archivo, Arial, sans-serif; text-align: left; color: #0b0b0c; background: ' + (on ? '#399be1' : '#ffffff'), () => { state.cls = name; state.time = t; }); }));
row.append(h, list); return row;
}));
document.querySelectorAll('[data-choice]').forEach((e) => { e.textContent = state.cls ? state.cls + ', ' + state.time.replace(/ /g, '\u00a0') : 'Tap a time above, or we’ll help you choose'; });
const request = state.cls ? state.cls + ', ' + state.time : 'Help me choose, ' + L.find((x) => x[0] === state.age)[1];
document.querySelector('[data-class]').value = request; document.querySelector('[data-request]').textContent = request;
$('sent').hidden = !state.sent; $('request').hidden = state.sent;
}
$('request').addEventListener('submit', (e) => { e.preventDefault(); state.sent = true; render(); });
render();
})();
