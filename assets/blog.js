const form = document.querySelector(".journal form");
const search = form.querySelector("input");
const category = form.querySelector("select");
const stories = document.querySelectorAll(".stories a");
const status = document.querySelector(".journal [role=status]");

function normalize(text) {
  return text.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").trim();
}

function filter() {
  const query = normalize(search.value);
  let count = 0;
  for (const story of stories) {
    const matches = !category.value || category.value === story.dataset.category;
    story.hidden = !matches || !normalize(story.textContent).includes(query);
    if (!story.hidden) count++;
  }
  status.textContent = count ? "" : status.dataset.empty;
}

form.hidden = false;
form.oninput = filter;
form.onsubmit = event => event.preventDefault();
form.onreset = () => {
  search.focus();
  requestAnimationFrame(filter);
};
window.addEventListener("pageshow", filter);
