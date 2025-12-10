const menuOpenButton = document.getElementById("menu-open-button");
const menuCloseButton = document.getElementById("menu-close-button");
const navbarLinks = document.querySelectorAll(".nav-menu .nav-link");
menuOpenButton.addEventListener("click", () => {
  document.body.classList.add("show-mobile-menu");
});
menuCloseButton.addEventListener("click", () => {
  document.body.classList.remove("show-mobile-menu");
});
navbarLinks.forEach(link => link.addEventListener("click", () => {
  if (window.innerWidth <= 640) document.body.classList.remove("show-mobile-menu");
}));

// Swiper for testimonials
const swiper = new Swiper(".slider-container", {
  loop: true,
  grabCursor: true,
  spaceBetween: 25,
  pagination: { el: ".swiper-pagination", clickable: true, dynamicBullets: true },
  navigation: { nextEl: ".swiper-button-next", prevEl: ".swiper-button-prev" },
  breakpoints: {
    0: { slidesPerView: 1 },
    710: { slidesPerView: 2 },
    1000: { slidesPerView: 3 }
  },
});

// Nav-link active state on scroll
const sections = document.querySelectorAll("section[id]");
window.addEventListener("scroll", () => {
  let scrollY = window.pageYOffset;
  sections.forEach(cur => {
    const sectionHeight = cur.offsetHeight;
    const sectionTop = cur.offsetTop - 80;
    const sectionId = cur.getAttribute("id");
    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      document.querySelector('.nav-menu a[href*=' + sectionId + ']').classList.add("active");
    } else {
      document.querySelector('.nav-menu a[href*=' + sectionId + ']').classList.remove("active");
    }
  });
});
