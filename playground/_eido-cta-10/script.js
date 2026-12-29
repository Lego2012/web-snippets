const btn = document.getElementById("testBtn");

btn.addEventListener("click", () => {
  console.log("Funktioniert!");
});

(() => {
  const stacks = document.querySelectorAll(".bw-10__stack");
  stacks.forEach((stack) => {
    if (stack.dataset.initialized === "true") return;
    stack.dataset.initialized = "true";

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      stack.classList.add("is-visible");
      return;
    }

    if (!("IntersectionObserver" in window)) {
      stack.classList.add("is-visible");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          stack.classList.toggle("is-visible", entry.isIntersecting);
        });
      },
      { threshold: 0.3 },
    );
    observer.observe(stack);
  });
})();
