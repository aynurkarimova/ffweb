const header = document.getElementById('header');
const menuToggle = document.querySelector('.menu-toggle');
const overlay = document.getElementById('overlay');
const navLinks = document.querySelectorAll('.nav a');

function setMenu(open) {
  header.classList.toggle('is-open', open);
  document.body.classList.toggle('menu-open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}

menuToggle.addEventListener('click', () => {
  setMenu(!header.classList.contains('is-open'));
});

overlay.addEventListener('click', () => setMenu(false));

navLinks.forEach((link) => {
  link.addEventListener('click', () => setMenu(false));
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') setMenu(false);
});

window.addEventListener('resize', () => {
  if (window.innerWidth >= 768) setMenu(false);
});

const slides = document.getElementById('slides');
const sliderEl = document.querySelector('.slider');
const prevBtn = document.querySelector('.slider__btn--prev');
const nextBtn = document.querySelector('.slider__btn--next');

const totalSlides = slides.children.length;
let currentIndex = 0;

function goToSlide(index) {
  currentIndex = (index + totalSlides) % totalSlides;
  slides.style.transform = `translateX(-${currentIndex * 100}%)`;
}

nextBtn.addEventListener('click', () => goToSlide(currentIndex + 1));
prevBtn.addEventListener('click', () => goToSlide(currentIndex - 1));

sliderEl.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowRight') goToSlide(currentIndex + 1);
  if (event.key === 'ArrowLeft') goToSlide(currentIndex - 1);
});