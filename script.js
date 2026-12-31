// A tiny enhancement: reveal sections gently as they enter the screen.
const revealTargets = document.querySelectorAll(
  ".intro, .photo-card, .kindness-list div, .letter-card, .promise, .final"
);

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealTargets.forEach((element) => {
    element.classList.add("reveal");
    observer.observe(element);
  });
} else {
  revealTargets.forEach((element) => element.classList.add("is-visible"));
}

// Gentle page transitions for the multi-page experience.
document.querySelectorAll('a[href$=".html"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    document.body.classList.add("is-leaving");
    window.setTimeout(() => { window.location.href = link.href; }, 430);
  });
});

// Floating petals on the home hero.
const petalField = document.querySelector(".petal-field");
if (petalField) {
  for (let i = 0; i < 18; i += 1) {
    const petal = document.createElement("i");
    petal.className = i % 4 === 0 ? "romance-heart" : "petal";
    if (i % 4 === 0) petal.textContent = "♡";
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.animationDuration = `${7 + Math.random() * 8}s`;
    petal.style.animationDelay = `${-Math.random() * 12}s`;
    petal.style.fontSize = `${12 + Math.random() * 12}px`;
    petal.style.transform = `scale(${0.5 + Math.random()})`;
    petalField.appendChild(petal);
  }
}

// Tiny fireworks on the wishes page.
const fireworks = document.querySelector(".fireworks");
if (fireworks) {
  for (let i = 0; i < 24; i += 1) {
    const spark = document.createElement("i");
    spark.className = "spark";
    spark.style.left = `${15 + Math.random() * 70}%`;
    spark.style.top = `${15 + Math.random() * 45}%`;
    spark.style.setProperty("--x", `${-90 + Math.random() * 180}px`);
    spark.style.setProperty("--y", `${-90 + Math.random() * 180}px`);
    spark.style.animationDelay = `${Math.random() * 3}s`;
    fireworks.appendChild(spark);
  }
}

// A subtle parallax response to the pointer.
const hero = document.querySelector(".hero");
if (hero && window.matchMedia("(pointer:fine)").matches) {
  hero.addEventListener("mousemove", (event) => {
    const x = (event.clientX / window.innerWidth - 0.5) * 10;
    const y = (event.clientY / window.innerHeight - 0.5) * 10;
    hero.style.setProperty("--parallax-x", `${x}px`);
    hero.style.setProperty("--parallax-y", `${y}px`);
  });
}
