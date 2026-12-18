// 메인 페이지 코드임

// 히어로 사진 슬라이드임 (Swiper)
const heroSwiper = new Swiper('.hero-swiper', {
  loop: true,
  autoplay: {
    delay: 3000,
    disableOnInteraction: false
  },
  pagination: {
    el: '.swiper-pagination',
    clickable: true
  },
  navigation: {
    nextEl: '.hero-next',
    prevEl: '.hero-prev'
  },
  // 버튼 읽어 주는 말 한국어로 바꿀 것임
  a11y: {
    prevSlideMessage: '이전 사진',
    nextSlideMessage: '다음 사진',
    paginationBulletMessage: '{{index}}번 사진'
  }
});

// 스크롤하면 섹션이 아래에서 올라오게 할 것임 (AOS)
AOS.init({
  duration: 800,
  once: true
});
