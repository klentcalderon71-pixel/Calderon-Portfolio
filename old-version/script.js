const btn = document.getElementById("theme-btn");
const icon = btn.querySelector("i");

function toggleTheme() {
  const root = document.documentElement;
  const isDark = root.dataset.theme === "dark";

  root.dataset.theme = isDark ? "light" : "dark";
  icon.className = isDark ? "fa-regular fa-moon" : "fa-regular fa-sun";
}

btn.addEventListener("click", function () {
  if (!document.startViewTransition) {
    toggleTheme();
    return;
  }

  const rect = btn.getBoundingClientRect();
  const x = rect.left + rect.width / 2;
  const y = rect.top + rect.height / 2;
  const radius = Math.hypot(
    Math.max(x, innerWidth - x),
    Math.max(y, innerHeight - y)
  );

  const transition = document.startViewTransition(toggleTheme);

  transition.ready.then(function () {
    document.documentElement.animate(
      {
        clipPath: [
          "circle(0px at " + x + "px " + y + "px)",
          "circle(" + radius + "px at " + x + "px " + y + "px)"
        ]
      },
      {
        duration: 700,
        easing: "ease-in-out",
        pseudoElement: "::view-transition-new(root)"
      }
    );
  });
});