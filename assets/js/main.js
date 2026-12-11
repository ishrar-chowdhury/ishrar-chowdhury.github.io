(() => {
  const root = document.documentElement;

  // Light/dark switch, remembered between visits
  document.querySelector("#theme").onclick = () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
  };

  // Highlight the current section in the menu
  const links = [...document.querySelectorAll("nav a")];
  const sections = links.map(a => document.querySelector(a.getAttribute("href")));
  const update = () => {
    const max = root.scrollHeight - innerHeight;
    let current = 0;
    sections.forEach((s, i) => { if (s.getBoundingClientRect().top < 160) current = i; });
    if (max > 0 && scrollY >= max - 2) current = sections.length - 1;
    links.forEach((a, i) => {
      a.classList.toggle("active", i === current);
      if (i === current) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
    });
  };
  addEventListener("scroll", update, { passive: true });
  addEventListener("resize", update);
  update();
})();
