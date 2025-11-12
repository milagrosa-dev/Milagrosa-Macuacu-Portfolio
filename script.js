// ===== Sticky Navigation Menu =====
const nav = document.querySelector("nav");
const scrollBtn = document.querySelector(".scroll-button a");

window.addEventListener("scroll", () => {
  if (document.documentElement.scrollTop > 20) {
    nav.classList.add("sticky");
    scrollBtn.style.display = "block";
  } else {
    nav.classList.remove("sticky");
    scrollBtn.style.display = "none";
  }
});

// ===== Side Navigation Menu =====
const body = document.querySelector("body");
const navBar = document.querySelector(".navbar");
const menuBtn = document.querySelector(".menu-btn");
const cancelBtn = document.querySelector(".cancel-btn");

menuBtn.addEventListener("click", () => {
  navBar.classList.add("active");
  menuBtn.style.opacity = "0";
  menuBtn.style.pointerEvents = "none";
  body.style.overflow = "hidden";
  scrollBtn.style.pointerEvents = "none";
});

cancelBtn.addEventListener("click", () => {
  navBar.classList.remove("active");
  menuBtn.style.opacity = "1";
  menuBtn.style.pointerEvents = "auto";
  body.style.overflow = "auto";
  scrollBtn.style.pointerEvents = "auto";
});

// Close nav when clicking a link
document.querySelectorAll(".menu li a").forEach(link => {
  link.addEventListener("click", () => {
    navBar.classList.remove("active");
    menuBtn.style.opacity = "1";
    menuBtn.style.pointerEvents = "auto";
  });
});

// ===== Modal Popup =====
const modal = document.getElementById("myModal");
const btn = document.getElementById("myBtn");
const span = document.getElementsByClassName("close")[0];

btn.addEventListener("click", () => {
  modal.style.display = "block";
  modal.style.opacity = "0";
  setTimeout(() => (modal.style.opacity = "1"), 50);
});

span.addEventListener("click", () => {
  modal.style.opacity = "0";
  setTimeout(() => (modal.style.display = "none"), 200);
});

window.addEventListener("click", event => {
  if (event.target === modal) {
    modal.style.opacity = "0";
    setTimeout(() => (modal.style.display = "none"), 200);
  }
});

// ===== Scroll Reveal Animations =====
const revealElements = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
  revealElements.forEach(section => {
    const sectionTop = section.getBoundingClientRect().top;
    const revealPoint = 120; // Distance from bottom to start fade-in
    if (sectionTop < window.innerHeight - revealPoint) {
      section.classList.add("visible");
    } else {
      section.classList.remove("visible");
    }
  });
});

