const swiper = new Swiper('.swiper', {
  // Optional parameters
  
  loop: true,

  autoplay: {
    delay: 3000
  },

  // If we need pagination
  pagination: {
    el: '.swiper-pagination',
    clickkable:true
  },

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
});