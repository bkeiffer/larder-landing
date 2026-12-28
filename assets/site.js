(() => {
  const buttons = document.querySelectorAll(".store");
  const figure = document.getElementById("cart-figure");
  const note = document.getElementById("store-note");
  if (buttons.length && figure && note) {
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        buttons.forEach((b) => b.setAttribute("aria-pressed", "false"));
        btn.setAttribute("aria-pressed", "true");
        figure.textContent = btn.dataset.total + " of $320.00";
        note.textContent = btn.dataset.store + " estimate";
      });
    });
  }

  const tabs = document.querySelectorAll(".meal-tab");
  const meals = document.querySelectorAll(".meal");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const want = tab.dataset.meal;
      tabs.forEach((t) => t.setAttribute("aria-selected", t === tab ? "true" : "false"));
      meals.forEach((meal) => {
        const on = want === "all" || meal.dataset.meal === want;
        meal.classList.toggle("is-dim", !on);
        meal.classList.toggle("is-focus", want !== "all" && on);
      });
    });
  });
})();
