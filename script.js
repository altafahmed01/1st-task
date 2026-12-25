
const filterButtons = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeBtn = document.querySelector('.close');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');

let currentIndex = 0;
let visibleImages = [];

// 1. Category Filter Logic
filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    document.querySelector('.filter-btn.active').classList.remove('active');
    button.classList.add('active');

    const filterValue = button.getAttribute('data-filter');

    galleryItems.forEach(item => {
      if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
        item.classList.remove('hide');
      } else {
        item.classList.add('hide');
      }
    });
  });
});

// Helper function to get currently visible images
function updateVisibleImages() {
  visibleImages = Array.from(galleryItems)
    .filter(item => !item.classList.contains('hide'))
    .map(item => item.querySelector('img').src);
}

// 2. Open Lightbox
galleryItems.forEach(item => {
  item.addEventListener('click', () => {
    updateVisibleImages();
    const clickedSrc = item.querySelector('img').src;
    currentIndex = visibleImages.indexOf(clickedSrc);
    lightboxImg.src = clickedSrc;
    lightbox.style.display = 'flex';
  });
});

// 3. Next & Prev Navigation
nextBtn.addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % visibleImages.length;
  lightboxImg.src = visibleImages[currentIndex];
});

prevBtn.addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + visibleImages.length) % visibleImages.length;
  lightboxImg.src = visibleImages[currentIndex];
});

// 4. Close Lightbox & Keyboard Support
closeBtn.addEventListener('click', () => lightbox.style.display = 'none');

lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) lightbox.style.display = 'none';
});

document.addEventListener('keydown', (e) => {
  if (lightbox.style.display === 'flex') {
    if (e.key === 'ArrowRight') nextBtn.click();
    if (e.key === 'ArrowLeft') prevBtn.click();
    if (e.key === 'Escape') lightbox.style.display = 'none';
  }
});
