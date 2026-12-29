// Contact form. This is a mock and sends nothing.
document.getElementById('message').addEventListener('submit', (e) => {
e.preventDefault();
document.getElementById('sent').hidden = false;
e.target.hidden = true;
});
