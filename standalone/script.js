/* ========================================
   VOGUE Magazine - JavaScript (React 버전과 동일)
   ======================================== */

// ========================================
// Global Variables
// ========================================

let currentPage = 0;
const totalPages = 6;
let isAnimating = false;

// Culture page state
let cultureExpandCount = 0;

// Video page state
let currentVideoIndex = 0;
const videoImages = [
  'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=640&h=360&fit=crop',
  'https://images.unsplash.com/photo-1558171813-4c088753af8f?w=640&h=360&fit=crop',
  'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=640&h=360&fit=crop',
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=640&h=360&fit=crop',
  'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=640&h=360&fit=crop',
  'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=640&h=360&fit=crop',
  'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=640&h=360&fit=crop',
  'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=640&h=360&fit=crop'
];

// Stamp images
const stampImages = [
  'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=120&h=120&fit=crop',
  'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=120&h=120&fit=crop',
  'https://images.unsplash.com/photo-1591561954557-26941169b49e?w=120&h=120&fit=crop',
  'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=120&h=120&fit=crop'
];

// Cursor spring animation
let cursorX = 0, cursorY = 0;
let targetX = 0, targetY = 0;

// ========================================
// Custom Cursor (Spring Animation)
// ========================================

const cursor = document.getElementById('cursor');

document.addEventListener('mousemove', (e) => {
  targetX = e.clientX;
  targetY = e.clientY;
});

function animateCursor() {
  // Spring effect with damping
  const damping = 0.12;
  cursorX += (targetX - cursorX) * damping;
  cursorY += (targetY - cursorY) * damping;
  
  cursor.style.left = (cursorX - 10) + 'px';
  cursor.style.top = (cursorY - 10) + 'px';
  
  requestAnimationFrame(animateCursor);
}
animateCursor();

function updateCursorColor() {
  const darkPages = [1, 3, 4]; // Fashion, Beauty, Culture
  if (darkPages.includes(currentPage)) {
    cursor.classList.add('light');
  } else {
    cursor.classList.remove('light');
  }
}

// ========================================
// Page Navigation (3D Flip Effect)
// ========================================

function goToPage(targetPage, direction) {
  if (isAnimating || targetPage === currentPage) return;
  if (targetPage < 0 || targetPage >= totalPages) return;

  isAnimating = true;
  
  const currentEl = document.querySelector('.page.active');
  const targetEl = document.querySelector(`.page[data-page="${targetPage}"]`);
  
  // Determine direction
  const dir = direction || (targetPage > currentPage ? 'forward' : 'backward');
  
  // Exit current page
  currentEl.classList.remove('active');
  currentEl.classList.add(dir === 'forward' ? 'exit-forward' : 'exit-backward');
  
  // Enter new page
  targetEl.classList.add(dir === 'forward' ? 'enter-forward' : 'enter-backward');
  
  setTimeout(() => {
    targetEl.classList.remove('enter-forward', 'enter-backward');
    targetEl.classList.add('active');
    
    currentEl.classList.remove('exit-forward', 'exit-backward');
    
    currentPage = targetPage;
    updateIndicators();
    updateCursorColor();
    
    setTimeout(() => {
      isAnimating = false;
    }, 100);
  }, 800);
}

function updateIndicators() {
  document.querySelectorAll('.indicator').forEach((ind, i) => {
    ind.classList.toggle('active', i === currentPage);
  });
}

// Indicator clicks
document.querySelectorAll('.indicator').forEach(ind => {
  ind.addEventListener('click', () => {
    const page = parseInt(ind.dataset.page);
    goToPage(page);
  });
});

// ========================================
// Scroll Navigation
// ========================================

document.addEventListener('wheel', (e) => {
  // Culture page special handling
  if (currentPage === 4) {
    handleCultureScroll(e);
    return;
  }
  
  // Video page special handling
  if (currentPage === 5) {
    handleVideoScroll(e);
    return;
  }
  
  if (isAnimating) return;
  
  if (e.deltaY > 20 && currentPage < totalPages - 1) {
    e.preventDefault();
    goToPage(currentPage + 1, 'forward');
  } else if (e.deltaY < -20 && currentPage > 0) {
    e.preventDefault();
    goToPage(currentPage - 1, 'backward');
  }
}, { passive: false });

// Keyboard navigation
document.addEventListener('keydown', (e) => {
  if (isAnimating) return;
  
  if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
    e.preventDefault();
    if (currentPage < totalPages - 1) goToPage(currentPage + 1, 'forward');
  } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
    e.preventDefault();
    if (currentPage > 0) goToPage(currentPage - 1, 'backward');
  }
});

// ========================================
// Page 3: Category Pills (Hover Video)
// ========================================

document.querySelectorAll('.cat-fashion-pill, .cat-living-pill').forEach(pill => {
  const video = pill.querySelector('video');
  
  pill.addEventListener('mouseenter', () => {
    video.play();
  });
  
  pill.addEventListener('mouseleave', () => {
    video.pause();
    video.currentTime = 0;
  });
});

// Polaroid hover
const polaroids = document.getElementById('polaroids');
const polaroidVideo = document.getElementById('polaroidVideo');
const polaroidVid = polaroidVideo?.querySelector('video');

if (polaroids && polaroidVideo) {
  polaroids.addEventListener('mouseenter', () => {
    polaroids.style.display = 'none';
    polaroidVideo.style.display = 'block';
    polaroidVid?.play();
  });
  
  polaroidVideo.addEventListener('mouseleave', () => {
    polaroidVideo.style.display = 'none';
    polaroids.style.display = 'flex';
    polaroidVid?.pause();
    if (polaroidVid) polaroidVid.currentTime = 0;
  });
}

// ========================================
// Page 4: Beauty - Stamp Trail
// ========================================

let lastStampTime = 0;
let stampCount = 0;
const stampContainer = document.getElementById('stampContainer');
const page4 = document.querySelector('.page-4');

page4?.addEventListener('mousemove', (e) => {
  const now = Date.now();
  if (now - lastStampTime < 150) return;
  
  lastStampTime = now;
  stampCount++;
  
  const stamp = document.createElement('div');
  stamp.className = 'stamp';
  stamp.style.left = e.clientX + 'px';
  stamp.style.top = e.clientY + 'px';
  
  const rotation = Math.random() * 40 - 20;
  const scale = 0.7 + Math.random() * 0.5;
  stamp.style.setProperty('--rotation', rotation + 'deg');
  stamp.style.setProperty('--scale', scale);
  stamp.style.zIndex = stampCount;
  
  const img = document.createElement('img');
  img.src = stampImages[Math.floor(Math.random() * stampImages.length)];
  stamp.appendChild(img);
  
  stampContainer?.appendChild(stamp);
  
  // Remove old stamps
  if (stampContainer && stampContainer.children.length > 15) {
    stampContainer.removeChild(stampContainer.firstChild);
  }
});

// ========================================
// Page 5: Culture - Expanding Cards
// ========================================

function handleCultureScroll(e) {
  if (isAnimating) return;
  
  const cards = document.querySelectorAll('.culture-card');
  const dots = document.querySelectorAll('.culture-dot');
  const hint = document.querySelector('.culture-hint');
  
  if (e.deltaY > 0) {
    if (cultureExpandCount < cards.length) {
      e.preventDefault();
      e.stopPropagation();
      isAnimating = true;
      
      cards[cultureExpandCount].classList.add('expanded');
      dots[cultureExpandCount].classList.add('active');
      cultureExpandCount++;
      
      if (cultureExpandCount === cards.length) {
        hint.textContent = 'Scroll to continue';
      }
      
      setTimeout(() => { isAnimating = false; }, 600);
    } else {
      goToPage(5, 'forward');
    }
  } else if (e.deltaY < 0) {
    if (cultureExpandCount > 0) {
      e.preventDefault();
      e.stopPropagation();
      isAnimating = true;
      
      cultureExpandCount--;
      cards[cultureExpandCount].classList.remove('expanded');
      dots[cultureExpandCount].classList.remove('active');
      
      hint.textContent = 'Scroll to expand';
      
      setTimeout(() => { isAnimating = false; }, 600);
    } else {
      goToPage(3, 'backward');
    }
  }
}

// ========================================
// Page 6: Video - Thumbnail Carousel
// ========================================

function handleVideoScroll(e) {
  if (isAnimating) return;
  
  e.preventDefault();
  e.stopPropagation();
  isAnimating = true;
  
  if (e.deltaY > 0) {
    currentVideoIndex = (currentVideoIndex + 1) % videoImages.length;
  } else {
    currentVideoIndex = (currentVideoIndex - 1 + videoImages.length) % videoImages.length;
  }
  
  updateVideoDisplay();
  
  setTimeout(() => { isAnimating = false; }, 400);
}

function updateVideoDisplay() {
  // Update list items
  const items = document.querySelectorAll('.video-item');
  items.forEach((item, i) => {
    item.classList.toggle('active', i === currentVideoIndex);
  });
  
  // Update thumbnails
  const thumbs = document.querySelectorAll('.video-thumb');
  const spacing = 80;
  
  thumbs.forEach((thumb, i) => {
    const offset = i - 1; // -1, 0, 1, 2
    const imgIndex = (currentVideoIndex + offset + videoImages.length) % videoImages.length;
    
    thumb.querySelector('img').src = videoImages[imgIndex];
    thumb.style.transform = `translateY(${offset * spacing}px)`;
    thumb.style.zIndex = offset === 0 ? 10 : 10 - Math.abs(offset);
    thumb.style.opacity = offset === 0 ? 1 : 0.6;
    thumb.style.transform += ` scale(${offset === 0 ? 1 : 0.95})`;
  });
}

// Initialize video display
updateVideoDisplay();

// ========================================
// Initialize
// ========================================

updateIndicators();
updateCursorColor();

console.log('VOGUE Magazine 로드 완료!');
