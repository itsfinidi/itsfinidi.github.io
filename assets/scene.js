const root = document.documentElement;
const theme = document.querySelector("#theme");
theme.setAttribute("aria-pressed", root.dataset.theme === "light");
function toggleTheme() {
  const light = root.dataset.theme !== "light";
  root.dataset.theme = light ? "light" : "dark";
  theme.setAttribute("aria-pressed", light);
  try { localStorage.theme = root.dataset.theme; } catch {}
}
theme.onclick = () => {
  if (document.startViewTransition && !root.classList.contains("still") &&
      !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.startViewTransition(toggleTheme);
  } else toggleTheme();
};

const menu = document.querySelector("#menu");
const nav = document.querySelector("#nav");
function expand(open) {
  menu.setAttribute("aria-expanded", open);
}
menu.onclick = () => expand(menu.getAttribute("aria-expanded") !== "true");
nav.onclick = () => expand(false);
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    expand(false);
    menu.focus();
  }
});
document.querySelector(".mast").addEventListener("focusout", event => {
  if (!nav.contains(event.relatedTarget) && event.relatedTarget !== menu) expand(false);
});

const hero = document.querySelector(".hero");
const pause = document.querySelector("#pause");
if (pause) {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  function setPaused(paused) {
    hero?.classList.toggle("paused", paused);
    root.classList.toggle("still", paused);
    pause.setAttribute("aria-pressed", paused);
  }
  setPaused(reduced.matches);
  reduced.onchange = () => setPaused(reduced.matches);
  pause.onclick = () => setPaused(!root.classList.contains("still"));
}
if (hero) {
  for (const cabin of hero.querySelectorAll(".cabin")) {
    cabin.onclick = () => cabin.setAttribute("aria-pressed", cabin.getAttribute("aria-pressed") !== "true");
  }
  const wish = hero.querySelector(".wish");
  wish.onclick = () => wish.classList.toggle("shoot");
  wish.onanimationend = () => wish.classList.remove("shoot");
}
root.classList.add("ready");
