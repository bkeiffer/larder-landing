(() => {
  const buttons = document.querySelectorAll(".store");
  const figure = document.getElementById("cart-figure");
  const note = document.getElementById("store-note");
  const meter = document.getElementById("cart-meter");
  if (buttons.length && figure && note) {
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        buttons.forEach((b) => b.setAttribute("aria-pressed", "false"));
        btn.setAttribute("aria-pressed", "true");
        figure.textContent = btn.dataset.total + " of $320.00";
        note.textContent = btn.dataset.store + " estimate";
        if (meter && btn.dataset.pct) meter.style.width = btn.dataset.pct + "%";
      });
    });
  }
})();
