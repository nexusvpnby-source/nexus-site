const toggle = document.querySelector('#toggle');
const menu = document.querySelector('nav');
function setMenu(open) {
  toggle.setAttribute('aria-expanded', open);
  menu.classList.toggle('open', open);
}
toggle.onclick = () => setMenu(!menu.classList.contains('open'));
menu.onclick = () => setMenu(false);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') setMenu(false);
});
const dialog = document.querySelector('dialog');
document.querySelectorAll('.zoom').forEach(button => {
  button.onclick = () => {
    const source = button.querySelector('img');
    dialog.querySelector('img').src = source.src;
    dialog.querySelector('img').alt = source.alt;
    dialog.showModal();
  };
});
dialog.onclick = () => dialog.close();

const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');
function paint() {
  const scale = Math.min(devicePixelRatio, 2);
  const w = canvas.width = canvas.clientWidth * scale;
  const h = canvas.height = canvas.clientHeight * scale;
  const narrow = canvas.clientWidth <= 940;
  const gradient = ctx.createLinearGradient(0,0,w,0);
  gradient.addColorStop(0,'#2eaaff00');
  gradient.addColorStop(.52,'#2289ff70');
  gradient.addColorStop(.8,'#1756ffcc');
  gradient.addColorStop(1,'#58ccff99');
  ctx.strokeStyle = gradient;
  ctx.lineWidth = scale * .95;
  for(let i=0;i<136;i++){
    const t=i/135;
    ctx.beginPath();
    ctx.moveTo(0,h*(1.15-t*.14));
    ctx.bezierCurveTo(w*.44,h*(1.15-t*.25),w*.42,h*(.45+t*.74),w*.72,h*.75);
    ctx.bezierCurveTo(w*.93,h*(.95-t*.68),w*.87,h*(.08+t*.7),w*1.1,h*((narrow?.43:-.24)+t*.65));
    ctx.stroke();
  }
}
new ResizeObserver(paint).observe(canvas);
