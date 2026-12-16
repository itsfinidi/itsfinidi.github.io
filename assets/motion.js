// All temporary effects share the same pause and motion preferences.
const hero = document.querySelector(".hero");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const fine = matchMedia("(hover: hover) and (pointer: fine)");
const enabled = () => !reduced.matches && !document.documentElement.classList.contains("still");
const particles = new Set();
function bit(x, y, dx, dy, duration) {
  if (particles.size >= 48) return;
  const node = document.createElement("i");
  node.className = "pixel-bit";
  node.setAttribute("aria-hidden", "true");
  const size = Math.random() > .5 ? 4 : 6;
  node.style.cssText = `width:${size}px;height:${size}px;background:${Math.random() < .18 ? "var(--amber)" : "var(--accent)"}`;
  document.body.append(node);
  particles.add(node);
  const animation = node.animate([
    {transform:`translate(${x}px,${y}px)`, opacity:.9},
    {transform:`translate(${x+dx}px,${y+dy}px) scale(.5)`, opacity:0}
  ], {duration, easing:"steps(12)"});
  animation.onfinish = () => { particles.delete(node); node.remove(); };
}

function portrait(img) {
  const button = document.createElement("button");
  button.className = "portrait";
  button.setAttribute("aria-label", document.documentElement.lang === "es" ? "Saludar a Finidi" : "Say hi to Finidi");
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 160;
  const ctx = canvas.getContext("2d");
  img.before(button);
  button.append(img, canvas);
  let blink = false, wink = false;
  function draw() {
    ctx.clearRect(0,0,160,160);
    if (!enabled() || !(blink || wink)) return;
    for (const [x,y,w] of [[71,62,13],[103,63,9]]) {
      if (!blink && x !== 71) continue;
      ctx.fillStyle = "#dd8551";
      ctx.fillRect(x,y,w,5);
      ctx.fillStyle = "#101419";
      ctx.fillRect(x,y+2,w,2);
    }
  }
  function autoBlink() {
    if (enabled() && !document.hidden && button.getBoundingClientRect().bottom > 0) {
      blink = true;
      draw();
      setTimeout(() => { blink = false; draw(); }, 115);
    }
    setTimeout(autoBlink, 3400 + Math.random()*3700);
  }
  setTimeout(autoBlink, 3100);
  button.onclick = () => {
    if (!enabled()) {
      button.style.outline = "3px solid var(--accent)";
      setTimeout(() => button.style.outline = "", 600);
      return;
    }
    wink = true;
    draw();
    setTimeout(() => { wink = false; draw(); }, 460);
    const r = button.getBoundingClientRect();
    for (let i=0; i<16; i++) {
      const a = i*Math.PI/8;
      bit(r.left+r.width/2+Math.cos(a)*50, r.top+r.height/2+Math.sin(a)*50,
          Math.cos(a)*48, Math.sin(a)*48, 540);
    }
  };
  return draw;
}

function traveler() {
  const sprite = document.createElement("span");
  sprite.className = "walker";
  sprite.setAttribute("aria-hidden","true");
  const colors = { h:"#ffac69", g:"#52ff9a", d:"#060a0f", w:"#f2f6ec" };
  const rows = ["..hhh...", ".hhhhh..", ".hddwd..", ".hhhhh..", ".gggd...", "ggdddg..", ".dddd..."];
  for (const cells of [rows, ["..dd.d..","..d..dd."]]) {
    const layer = document.createElement("i");
    const pixels = [];
    cells.forEach((row,y) => [...row].forEach((key,x) => {
      if (colors[key]) pixels.push(`${4*x}px ${4*y}px ${colors[key]}`);
    }));
    layer.style.boxShadow = pixels.join(",");
    layer.style.top = cells === rows ? "0" : "28px";
    sprite.append(layer);
  }
  hero.append(sprite);
}

const image = document.querySelector(".intro img,.invitation img");
const redraw = image && portrait(image);
if (hero) traveler();
const layers = [...document.querySelectorAll(".valley path")];
const sky = document.querySelector(".sky");
let last = 0;
function move(event) {
  if (!enabled() || !fine.matches || event.pointerType !== "mouse") return;
  const {clientX:x,clientY:y} = event;
  if (hero) {
    const r = hero.getBoundingClientRect();
    const offset = (x/innerWidth-.5);
    layers.forEach((layer,i) => layer.style.transform = `translateX(${offset*(i+1)*1.6}px) scaleX(1.025) translateX(-4px)`);
    sky.style.transform = `translate(${offset*30}px,${(y-r.top-r.height/2)*.018}px)`;
  }
  if (event.timeStamp-last > 48 && !event.target.closest("button,form,article.journal p,a:not(.story-card)")) {
    last = event.timeStamp;
    bit(x+4,y+6,Math.random()*22-11,28+Math.random()*44,580);
  }
}
const area = hero || (document.querySelector(".journal") && document.querySelector("main"));
area?.addEventListener("pointermove",move);
area?.addEventListener("pointerleave",reset);
const surfaces = document.querySelectorAll(".cta,.work-grid .window,.cover");
for (const el of surfaces) {
  el.addEventListener("pointermove",e => {
    if (!enabled() || !fine.matches || e.pointerType !== "mouse" || e.target.closest(".toolbar")) {
      el.style.transform = "";
      return;
    }
    const r = el.getBoundingClientRect();
    const x = (e.clientX-r.left)/r.width-.5, y = (e.clientY-r.top)/r.height-.5;
    el.style.transform = el.matches(".cta") ? `translate(${x*9}px,${y*8}px)` :
      `perspective(1100px) rotateX(${-y*5}deg) rotateY(${x*5}deg)`;
  });
  el.addEventListener("pointerleave",() => el.style.transform = "");
}

const logo = document.querySelector(".brand");
function restoreLogo() {
  logo.querySelectorAll(".shard").forEach(s => s.remove());
  for (const img of logo.querySelectorAll("img")) img.style.opacity = "";
}
logo.addEventListener("pointerenter",() => {
  if (!enabled() || !fine.matches || logo.querySelector(".shard")) return;
  const img = [...logo.querySelectorAll("img")].find(i => i.offsetWidth);
  if (!img?.naturalWidth) return;
  for (let i=0; i<16; i++) {
    const piece = document.createElement("span");
    piece.className = "shard";
    piece.style.backgroundImage = `url("${img.src}")`;
    piece.style.clipPath = `inset(${i<8?0:50}% ${(7-i%8)*12.5}% ${i<8?50:0}% ${(i%8)*12.5}%)`;
    logo.append(piece);
    piece.animate([{transform:"none"},{transform:`translate(${(i%8-3)*3}px,${i<8?-8:8}px)`},{transform:"none"}],
      {duration:430, easing:"steps(8)"});
  }
  img.style.opacity = "0";
  setTimeout(restoreLogo,440);
});
function reset() {
  redraw?.();
  for (const el of [...layers,...surfaces]) el.style.transform = "";
  if (sky) sky.style.transform = "";
  if (!enabled()) {
    restoreLogo();
    particles.forEach(p => p.remove());
    particles.clear();
    document.querySelectorAll(".arrive").forEach(el => el.classList.remove("arrive"));
  }
}
reduced.addEventListener("change",reset);
document.querySelector("#pause")?.addEventListener("click",reset);
if (area) {
  document.addEventListener("keydown",event => {
    if (event.key.toLowerCase() !== "p" || event.repeat || event.altKey || event.ctrlKey || event.metaKey ||
        !enabled() || event.target.closest("input,textarea,select,[contenteditable]")) return;
    for (let i=0; i<44; i++) bit(Math.random()*innerWidth,-8,0,innerHeight+30,1000+Math.random()*1400);
  });
}
const observer = new IntersectionObserver(entries => {
  for (const {target,isIntersecting} of entries) {
    if (!isIntersecting) continue;
    observer.unobserve(target);
    if (enabled() && !target.matches(":focus-within,:target")) target.classList.add("arrive");
  }
});
document.querySelectorAll("main > section.wrap, .work-grid article, .story-card, article.journal .cover").forEach(el => observer.observe(el));
