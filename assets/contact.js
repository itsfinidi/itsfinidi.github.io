const form = document.querySelector(".mailbox form");
if (form) {
  const submit = form.querySelector("button");
  const status = form.querySelector("[role=status]");
  const message = form.elements.message;
  message.addEventListener("input", () => message.setCustomValidity(""));
  form.addEventListener("submit", async event => {
    event.preventDefault();
    if (submit.disabled || form.elements._honey.value) return;
    if (!message.value.trim()) {
      message.setCustomValidity(message.placeholder);
      message.reportValidity();
      return;
    }
    const data = Object.fromEntries(new FormData(form));
    const url = new URL(form.action);
    url.pathname = "/ajax" + url.pathname;
    status.classList.remove("sent");
    status.textContent = form.dataset.sending;
    const inputs = form.querySelectorAll("input,textarea,select,button");
    inputs.forEach(input => input.disabled = true);
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 20000);
    try {
      const response = await fetch(url, {
        method: "POST", signal: controller.signal,
        headers: {Accept: "application/json", "Content-Type": "application/json"},
        body: JSON.stringify(data)
      });
      if (!response.ok || String((await response.json()).success) !== "true") {
        throw new Error("Unconfirmed submission");
      }
      form.reset();
      status.classList.add("sent");
      status.textContent = form.dataset.sent;
    } catch {
      status.textContent = form.dataset.error;
    } finally {
      clearTimeout(timer);
      inputs.forEach(input => input.disabled = false);
    }
  });
}
