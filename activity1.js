const btnColors = ['#fadadd', '#f8bbd0', '#fff', '#e1bee7', '#26a69a', '#f06292'];
const floatingButtons = document.getElementById('floating-buttons');

function createFloatingButton(left, delay, color) {
    const btn = document.createElement('div');
    btn.className = 'floating-btn';
    btn.style.left = left + 'vw';
    btn.style.top = '110vh';
    btn.style.background = `radial-gradient(circle at 30% 30%, #ffffff 60%, ${color} 100%)`;
    btn.style.animationDelay = delay + 's';

    btn.innerHTML = `<svg viewBox="0 0 22 22" fill="none">
        <circle cx="11" cy="11" r="10" stroke="#f06292" stroke-width="2" fill="${color}" />
        <circle cx="7" cy="7" r="2" fill="#fff" />
        <circle cx="15" cy="7" r="2" fill="#fff" />
        <circle cx="7" cy="15" r="2" fill="#fff" />
        <circle cx="15" cy="15" r="2" fill="#fff" />
    </svg>`;
    floatingButtons.appendChild(btn);
}

for(let i=0; i<12; i++){
    const left = Math.random() * 90; // vw
    const delay = Math.random() * 17;
    const color = btnColors[Math.floor(Math.random() * btnColors.length)];
    createFloatingButton(left, delay, color);
}
const sewingBtn = document.getElementById('sewing-btn');
const bioText = document.getElementById('bio-text');
const bioColors = ['#26a69a', '#f06292', '#ce93d8', '#039be5', '#757575'];
let colorIndex = 0;

sewingBtn.addEventListener('click', function() {
    colorIndex = (colorIndex + 1) % bioColors.length;
    bioText.style.color = bioColors[colorIndex];
});

window.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        alert("Welcome to Joanna's digital business card!");
    }, 400);
});