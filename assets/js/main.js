const hamburger = document.querySelector(".hamburger");
const nav = document.querySelector(".nav");
const overlay = document.querySelector(".overlay");
// 修正４
const navLinks = document.querySelectorAll('.header-link');

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  nav.classList.toggle("active");
  overlay.classList.toggle("active");
});

overlay.addEventListener("click", () => {
  hamburger.classList.remove("active");
  nav.classList.remove("active");
  overlay.classList.remove("active");
});
// 修正５
/* メニュークリックで自動で閉じる */
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    nav.classList.remove('active');
    overlay.classList.remove('active');
  });
});

/* =====================
  Swiper
===================== */

document.addEventListener('DOMContentLoaded', () => {
const swiper = new Swiper('.swiper', {
  loop: true,
  slidesPerView: 1,
  spaceBetween: 0,

  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },
  // 修正１
  breakpoints: {
    768: {
      slidesPerView: 3,
    }
  },
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
});
});

