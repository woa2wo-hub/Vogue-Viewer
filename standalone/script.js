/* ========================================
   VOGUE Magazine - JavaScript
   ======================================== */

// ========================================
// Global Variables
// ========================================

let currentPage = 1;
const totalPages = 6;
let isScrolling = false;
let cursorX = 0;
let cursorY = 0;
let targetX = 0;
let targetY = 0;

// Video page state
let currentVideoIndex = 0;
const videoTitles = [
  'Troya',
  'Versace Fragrance', 
  'Hermès Ski',
  'Dior Rouge',
  'Vogue The Independents',
  'Louis Vuitton Cruise',
  'Jacquemus'
];

// Stamp images for beauty page
const stampImages = [
  'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=120&h=120&fit=crop',
  'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=120&h=120&fit=crop',
  'https://images.unsplash.com/photo-1591561954557-26941169b49e?w=120&h=120&fit=crop',
  'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=120&h=120&fit=crop'
];

// ========================================
// Custom Cursor
// ========================================

const cursor = document.getElementById('cursor');

document.addEventListener('mousemove', (e) => {
  targetX = e.clientX;
  targetY = e.clientY;
});

function animateCursor() {
  // Spring animation effect
  const damping = 0.15;
  cursorX += (targetX - cursorX) * damping;
  cursorY += (targetY - cursorY) * damping;
  
  cursor.style.left = cursorX - 10 + 'px';
  cursor.style.top = cursorY - 10 + 'px';
  
  requestAnimationFrame(animateCursor);
}

animateCursor();

// Invert cursor on dark backgrounds
function updateCursorStyle() {
  const page = document.querySelector('.page.active');
  const pageNum = parseInt(page.dataset.page);
  
  if (pageNum === 2 || pageNum === 4 || pageNum === 5) {
    cursor.classList.add('inverted');
  } else {
    cursor.classList.remove('inverted');
  }
}

// ========================================
// Page Navigation
// ========================================

function goToPage(pageNum) {
  if (pageNum < 1 || pageNum > totalPages || isScrolling) return;
  
  isScrolling = true;
  
  const currentPageEl = document.querySelector('.page.active');
  const nextPageEl = document.querySelector(`.page[data-page="${pageNum}"]`);
  
  // Exit animation
  if (pageNum > currentPage) {
    currentPageEl.classList.add('exit-left');
  } else {
    currentPageEl.classList.add('exit-right');
  }
  
  currentPageEl.classList.remove('active');
  
  // Enter animation
  setTimeout(() => {
    currentPageEl.classList.remove('exit-left', 'exit-right');
    nextPageEl.classList.add('active');
    currentPage = pageNum;
    updatePageIndicator();
    updateCursorStyle();
    
    setTimeout(() => {
      isScrolling = false;
    }, 400);
  }, 300);
}

function updatePageIndicator() {
  document.querySelector('.current-page').textContent = 
    currentPage.toString().padStart(2, '0');
}

// ========================================
// Scroll Navigation
// ========================================

document.addEventListener('wheel', (e) => {
  // Special handling for page 5 (culture) and page 6 (video)
  if (currentPage === 5) {
    handleCultureScroll(e);
    return;
  }
  
  if (currentPage === 6) {
    handleVideoScroll(e);
    return;
  }
  
  if (isScrolling) return;
  
  if (e.deltaY > 0 && currentPage < totalPages) {
    goToPage(currentPage + 1);
  } else if (e.deltaY < 0 && currentPage > 1) {
    goToPage(currentPage - 1);
  }
});

// ========================================
// Page 4: Beauty - Stamp Trail Effect
// ========================================

const stampContainer = document.getElementById('stampContainer');
let lastStampTime = 0;
let stampCount = 0;

document.querySelector('.page-4').addEventListener('mousemove', (e) => {
  const now = Date.now();
  if (now - lastStampTime < 150) return;
  
  lastStampTime = now;
  stampCount++;
  
  const stamp = document.createElement('div');
  stamp.className = 'stamp';
  stamp.style.left = e.clientX + 'px';
  stamp.style.top = e.clientY + 'px';
  stamp.style.setProperty('--rotation', (Math.random() * 40 - 20) + 'deg');
  stamp.style.zIndex = stampCount;
  
  const img = document.createElement('img');
  img.src = stampImages[Math.floor(Math.random() * stampImages.length)];
  stamp.appendChild(img);
  
  stampContainer.appendChild(stamp);
  
  // Remove old stamps
  if (stampContainer.children.length > 15) {
    stampContainer.removeChild(stampContainer.firstChild);
  }
});

// ========================================
// Page 5: Culture - Expanding Cards
// ========================================

let cultureExpandCount = 0;

function handleCultureScroll(e) {
  if (isScrolling) return;
  
  const cards = document.querySelectorAll('.culture-card');
  
  if (e.deltaY > 0) {
    if (cultureExpandCount < cards.length) {
      isScrolling = true;
      cards[cultureExpandCount].classList.add('expanded');
      cultureExpandCount++;
      setTimeout(() => { isScrolling = false; }, 600);
    } else {
      goToPage(6);
    }
  } else if (e.deltaY < 0) {
    if (cultureExpandCount > 0) {
      isScrolling = true;
      cultureExpandCount--;
      cards[cultureExpandCount].classList.remove('expanded');
      setTimeout(() => { isScrolling = false; }, 600);
    } else {
      goToPage(4);
    }
  }
}

// ========================================
// Page 6: Video - Thumbnail Carousel
// ========================================

function handleVideoScroll(e) {
  if (isScrolling) return;
  
  isScrolling = true;
  
  if (e.deltaY > 0) {
    currentVideoIndex = (currentVideoIndex + 1) % videoTitles.length;
  } else {
    currentVideoIndex = (currentVideoIndex - 1 + videoTitles.length) % videoTitles.length;
  }
  
  updateVideoDisplay();
  
  setTimeout(() => { isScrolling = false; }, 400);
}

function updateVideoDisplay() {
  // Update list
  const items = document.querySelectorAll('.video-item');
  items.forEach((item, i) => {
    if (i === currentVideoIndex) {
      item.classList.add('active');
    } else {
      item.classList.remove('active');
    }
  });
  
  // Update thumbnails
  const thumbs = document.querySelectorAll('.video-thumb');
  thumbs.forEach((thumb, i) => {
    const offset = i - 1; // -1, 0, 1, 2
    const spacing = 80;
    
    thumb.style.transform = `translateY(${offset * spacing}px)`;
    thumb.style.zIndex = offset === 0 ? 10 : 10 - Math.abs(offset);
    thumb.style.opacity = offset === 0 ? 1 : 0.6;
    thumb.style.scale = offset === 0 ? 1 : 0.95;
  });
}

// Initialize video display
updateVideoDisplay();

// ========================================
// Fashion Page - Video on Hover
// ========================================

const fashionContainer = document.querySelector('.fashion-image-container');
const fashionVideo = document.querySelector('.fashion-video');

if (fashionContainer && fashionVideo) {
  fashionContainer.addEventListener('mouseenter', () => {
    fashionVideo.play();
  });
  
  fashionContainer.addEventListener('mouseleave', () => {
    fashionVideo.pause();
    fashionVideo.currentTime = 0;
  });
}

// ========================================
// Initialize
// ========================================

updatePageIndicator();
updateCursorStyle();

console.log('VOGUE Magazine loaded successfully!');
