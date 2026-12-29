// Дрібні взаємодії головної: пасма, шапка, меню, до/після, нижня панель запису. Без бібліотек.

// Пасма: натиск показує назву відтінку (на смартфоні — у спільному підписі під рядом).
const strands = [...document.querySelectorAll<HTMLButtonElement>("[data-strand]")];
const caption = document.querySelector<HTMLElement>("[data-strand-caption]");
strands.forEach((btn) => {
  btn.addEventListener("click", () => {
    const open = btn.getAttribute("aria-expanded") === "true";
    strands.forEach((b) => b.setAttribute("aria-expanded", "false"));
    btn.setAttribute("aria-expanded", String(!open));
    if (caption) {
      const name = btn.querySelector(".strand__name")?.textContent ?? "";
      caption.textContent = open ? "Торкніться пасма, щоб побачити назву відтінку" : name;
      caption.classList.toggle("is-set", !open);
    }
  });
});

// Шапка: лінія після прокрутки.
const header = document.querySelector<HTMLElement>("[data-header]");
const onScroll = () => header?.classList.toggle("is-scrolled", window.scrollY > 8);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

// Мобільне меню: закрити після вибору розділу.
const menu = document.querySelector<HTMLDetailsElement>("[data-menu]");
menu?.querySelectorAll("[data-menu-link]").forEach((a) => a.addEventListener("click", () => { menu.open = false; }));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menu?.open) { menu.open = false; menu.querySelector("summary")?.focus(); }
});

// До/після: повзунок керує межею.
document.querySelectorAll<HTMLElement>("[data-ba]").forEach((box) => {
  const range = box.querySelector<HTMLInputElement>("input[type=range]");
  if (!range) return;
  const set = () => box.style.setProperty("--pos", `${range.value}%`);
  range.addEventListener("input", set);
  set();
});

// Нижня панель запису: з'являється, коли перший екран прокручено.
const bar = document.querySelector<HTMLElement>("[data-bookbar]");
const hero = document.getElementById("hero");
if (bar && hero && "IntersectionObserver" in window) {
  new IntersectionObserver(([entry]) => {
    bar.classList.toggle("is-shown", !entry.isIntersecting);
    bar.inert = entry.isIntersecting;
  }, { threshold: 0 }).observe(hero);
} else {
  bar?.classList.add("is-shown");
}
