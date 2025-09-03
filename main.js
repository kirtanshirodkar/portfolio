/* --- Year --- */
document.getElementById('year').textContent = new Date().getFullYear();

/* --- Mobile Nav Toggle --- */
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav__links');
hamburger.addEventListener('click', ()=> {
  navLinks.classList.toggle('open');
  hamburger.classList.toggle('open');
});

/* --- Swiper: Portfolio --- */
const portfolioSwiper = new Swiper('.portfolio-swiper', {
  loop:true,
  centeredSlides:true,
  slidesPerView:'auto',
  spaceBetween:40,
  grabCursor:true,
  navigation:{
    nextEl:'.swiper-button-next',
    prevEl:'.swiper-button-prev'
  },
  breakpoints:{
    768:{spaceBetween:60}
  }
});

/* --- Services card carousel --- */
const servicesSwiper = new Swiper('.services-swiper', {
  loop: true,
  slidesPerView: 1,
  spaceBetween: 40,
  centeredSlides: true,
  grabCursor: true,

  pagination: {
    el: '.services-swiper .swiper-pagination',
    clickable: true,
  },
//  navigation: {
//    nextEl: '.services-swiper .swiper-button-next',
//    prevEl: '.services-swiper .swiper-button-prev',
//  },

  /* wider screens: show a hint of the next card */
  breakpoints: {
    992: { slidesPerView: 'auto', spaceBetween: 60 },
  },
});

/* --- Testimonials carousel --- */
const testimonialsSwiper = new Swiper('.testimonials-swiper', {
  loop: true,
  slidesPerView: 1,
  centeredSlides: true,
  spaceBetween: 40,
  grabCursor: true,

  pagination: {
    el: '.testimonials-swiper .swiper-pagination',
    clickable: true,
  },

  breakpoints: {
    992: {           // show a hint of neighbours on wide screens
      slidesPerView: 'auto',
      spaceBetween: 60,
    },
  },
});




