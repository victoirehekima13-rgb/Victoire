/* ── Preloader ── */
window.addEventListener("load", () => {
  setTimeout(
    () => document.getElementById("preloader").classList.add("hidden"),
    900
  );
});

/* ── Header scroll ── */
window.addEventListener("scroll", () => {
  document.getElementById("header").classList.toggle("scrolled", scrollY > 60);
  document.getElementById("scrollTop").classList.toggle("show", scrollY > 400);
});

/* ── Scroll top ── */
document
  .getElementById("scrollTop")
  .addEventListener("click", () =>
    window.scrollTo({ top: 0, behavior: "smooth" })
  );

/* ── Burger menu ── */
const burger = document.getElementById("burger");
const nav = document.getElementById("mainNav");
burger.addEventListener("click", () => {
  nav.classList.toggle("open");
  const spans = burger.querySelectorAll("span");
  if (nav.classList.contains("open")) {
    spans[0].style.transform = "rotate(45deg) translate(5px,5.5px)";
    spans[1].style.opacity = "0";
    spans[2].style.transform = "rotate(-45deg) translate(5px,-5.5px)";
  } else {
    spans.forEach((s) => {
      s.style.transform = "";
      s.style.opacity = "";
    });
  }
});

/* ── Smooth links & close menu ── */
document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener("click", (e) => {
    const t = document.querySelector(a.getAttribute("href"));
    if (!t) return;
    e.preventDefault();
    nav.classList.remove("open");
    document.querySelectorAll("#burger span").forEach((s) => {
      s.style.transform = "";
      s.style.opacity = "";
    });
    window.scrollTo({ top: t.offsetTop - 76, behavior: "smooth" });
  });
});

/* ── Carousel ── */
const track = document.getElementById("carouselTrack");
const slides = track.querySelectorAll(".carousel-slide");
const dotsC = document.getElementById("carDots");
let cur = 0,
  timer;

slides.forEach((_, i) => {
  const d = document.createElement("div");
  d.className = "carousel-dot" + (i === 0 ? " active" : "");
  d.addEventListener("click", () => goTo(i));
  dotsC.appendChild(d);
});

function goTo(n) {
  cur = (n + slides.length) % slides.length;
  track.style.transform = `translateX(-${cur * 100}%)`;
  dotsC
    .querySelectorAll(".carousel-dot")
    .forEach((d, i) => d.classList.toggle("active", i === cur));
  resetTimer();
}

function resetTimer() {
  clearInterval(timer);
  timer = setInterval(() => goTo(cur + 1), 5500);
}

document
  .getElementById("carPrev")
  .addEventListener("click", () => goTo(cur - 1));
document
  .getElementById("carNext")
  .addEventListener("click", () => goTo(cur + 1));
resetTimer();

/* ── Reveal on scroll ── */
const revealObs = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) e.target.classList.add("visible");
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
);

document
  .querySelectorAll(".reveal,.reveal-left,.reveal-right")
  .forEach((el) => revealObs.observe(el));

/* ── Form submit ── */
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  alert(
    "✅ Merci ! Votre message a bien été envoyé. Notre équipe vous contactera sous 48h."
  );
  e.target.reset();
});
