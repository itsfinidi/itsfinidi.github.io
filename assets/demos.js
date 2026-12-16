const city = document.querySelector(".city");
const scenes = document.querySelectorAll("[data-scene]");
for (const button of scenes) {
  button.hidden = false;
  button.addEventListener("click", () => {
    city.src = button.dataset.src;
    city.alt = button.dataset.alt;
    for (const scene of scenes) scene.setAttribute("aria-pressed", scene === button);
  });
}

const sample = document.querySelector("#sample");
const toggle = document.querySelector("[aria-controls=sample]");
const state = document.querySelector("#opencode-tidy [role=status]");
toggle.hidden = false;
toggle.addEventListener("click", () => {
  sample.hidden = !sample.hidden;
  toggle.textContent = sample.hidden ? toggle.dataset.restore : toggle.dataset.hide;
  state.textContent = `${sample.textContent} · ${sample.hidden ? state.dataset.hidden : state.dataset.visible}`;
});

const votes = document.querySelector("#votes");
const circle = document.querySelector(".plot circle");
const count = document.querySelector(".plot tspan");
const output = document.querySelector("output[for=votes]");
function compare() {
  // The reference circle has radius 60 for 100 votes. Scale area, not diameter.
  circle.setAttribute("r", 60 * Math.sqrt(votes.valueAsNumber / 100));
  count.textContent = output.value = votes.value;
}
votes.hidden = false;
votes.addEventListener("input", compare);
compare();
