/* ========================================
   VOGUE Magazine - JavaScript
   React 버전과 100% 동일하게
   ======================================== */

// ========================================
// Global State
// ========================================

let currentPage = 0;
const totalPages = 6;
let isAnimating = false;
let direction = 'forward';

// Culture page
let cultureExpandCount = 0;
let cultureScrolling = false;

// Video page
let videoCurrentIndex = 0;
let videoScrolling = false;

// Video data (same as React)
const videos = [
  { title: 'Troya', image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=640&h=360&fit=crop' },
  { title: 'Versace Fragrance', image: 'https://images.unsplash.com/photo-1558171813-4c088753af8f?w=640&h=360&fit=crop' },
  { title: 'Hermès Ski', image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=640&h=360&fit=crop' },
  { title: 'Dior Rouge', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=640&h=360&fit=crop' },
  { title: 'Vogue The Independents', image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=640&h=360&fit=crop' },
  { title: 'Louis Vuitton Cruise', image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=640&h=360&fit=crop' },
  { title: 'Jacquemus', image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=640&h=360&fit=crop' },
  { title: 'Vogue Pr Da Pra', image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=640&h=360&fit=crop' },
];

// Stamp images (same as React)
const stampImages = [
  'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=200&h=200&fit=crop',
  'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=200&h=200&fit=crop',
  'https://images.unsplash.com/photo-1591561954557-26941169b49e?w=200&h=200&fit=crop',
  'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=200&h=200&fit=crop',
  'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=200&h=200&fit=crop',
  'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?w=200&h=200&fit=crop',
];

// ========================================
// Custom Cursor
// Spring animation: damping 20, stiffness 150, mass 0.5
// ========================================

const cursor = document.getElementById('cursor');
let cursorX = 0;
let cursorY = 0;
let targetX = 0;
let targetY = 0;

// Spring physics
const springConfig = { damping: 20, stiffness: 150, mass: 0.5 };
let velocityX = 0;
let velocityY = 0;

document.addEventListener('mousemove', (e) => {
  targetX = e.clientX;
  targetY = e.clientY;
});

function animateCursor() {
  // Spring physics calculation
  const dx = targetX - cursorX;
  const dy = targetY - cursorY;
  
  const springForceX = dx * springConfig.stiffness;
  const springForceY = dy * springConfig.stiffness;
  
  const dampingForceX = velocityX * springConfig.damping;
  const dampingForceY = velocityY * springConfig.damping;
  
  const accelerationX = (springForceX - dampingForceX) / springConfig.mass;
  const accelerationY = (springForceY - dampingForceY) / springConfig.mass;
  
  velocityX += accelerationX * 0.016; // 60fps
  velocityY += accelerationY * 0.016;
  
  cursorX += velocityX * 0.016;
  cursorY += velocityY * 0.016;
  
  cursor.style.left = cursorX + 'px';
  cursor.style.top = cursorY + 'px';
  
  requestAnimationFrame(animateCursor);
}

animateCursor();

// ========================================
// Page Navigation
// 3D flip effect with rotateY
// ========================================

function goToPage(targetPage) {
  if (isAnimating) return;
  if (targetPage === currentPage) return;
  if (targetPage < 0 || targetPage >= totalPages) return;
  
  isAnimating = true;
  direction = targetPage > currentPage ? 'forward' : 'backward';
  
  const currentEl = document.querySelector('.page.active');
  const targetEl = document.querySelector(`.page[data-page="${targetPage}"]`);
  
  // Exit animation
  currentEl.classList.remove('active');
  currentEl.classList.add(direction === 'forward' ? 'exit-forward' : 'exit-backward');
  
  // Enter animation (after transition)
  setTimeout(() => {
    currentEl.classList.remove('exit-forward', 'exit-backward');
    targetEl.classList.add('active');
    
    currentPage = targetPage;
    updateIndicators();
    
    // Reset culture state when leaving
    if (targetPage !== 4) {
      resetCultureCards();
    }
    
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
    goToPage(parseInt(ind.dataset.page));
  });
});

// ========================================
// Scroll Navigation
// ========================================

document.addEventListener('wheel', (e) => {
  // Culture page has its own scroll handler
  if (currentPage === 4) {
    handleCultureScroll(e);
    return;
  }
  
  // Video page has its own scroll handler
  if (currentPage === 5) {
    handleVideoScroll(e);
    return;
  }
  
  if (isAnimating) return;
  
  e.preventDefault();
  
  if (e.deltaY > 20) {
    goToPage(currentPage + 1);
  } else if (e.deltaY < -20) {
    goToPage(currentPage - 1);
  }
}, { passive: false });

// Keyboard navigation
document.addEventListener('keydown', (e) => {
  if (isAnimating) return;
  
  if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
    e.preventDefault();
    goToPage(currentPage + 1);
  } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
    e.preventDefault();
    goToPage(currentPage - 1);
  }
});

// Touch navigation
let touchStartY = 0;

document.addEventListener('touchstart', (e) => {
  touchStartY = e.touches[0].clientY;
}, { passive: true });

document.addEventListener('touchend', (e) => {
  if (isAnimating) return;
  
  const deltaY = touchStartY - e.changedTouches[0].clientY;
  
  if (deltaY > 50) {
    goToPage(currentPage + 1);
  } else if (deltaY < -50) {
    goToPage(currentPage - 1);
  }
}, { passive: true });

// ========================================
// Page 2: Categories
// Pill hover -> video, Polaroid hover -> video
// ========================================

// Fashion pill
const fashionPill = document.getElementById('fashionPill');
const fashionPillVideo = fashionPill?.querySelector('video');

if (fashionPill && fashionPillVideo) {
  fashionPill.addEventListener('mouseenter', () => {
    fashionPillVideo.play();
  });
  fashionPill.addEventListener('mouseleave', () => {
    fashionPillVideo.pause();
    fashionPillVideo.currentTime = 0;
  });
}

// Living pill
const livingPill = document.getElementById('livingPill');
const livingPillVideo = livingPill?.querySelector('video');

if (livingPill && livingPillVideo) {
  livingPill.addEventListener('mouseenter', () => {
    livingPillVideo.play();
  });
  livingPill.addEventListener('mouseleave', () => {
    livingPillVideo.pause();
    livingPillVideo.currentTime = 0;
  });
}

// Polaroids -> video
const polaroids = document.getElementById('catPolaroids');
const polaroidVideo = document.getElementById('catPolaroidVideo');
const polaroidVid = polaroidVideo?.querySelector('video');

if (polaroids && polaroidVideo && polaroidVid) {
  polaroids.addEventListener('mouseenter', () => {
    polaroids.style.display = 'none';
    polaroidVideo.classList.add('show');
    polaroidVid.play();
  });
  
  polaroidVideo.addEventListener('mouseleave', () => {
    polaroidVideo.classList.remove('show');
    polaroids.style.display = 'flex';
    polaroidVid.pause();
    polaroidVid.currentTime = 0;
  });
}

// ========================================
// Page 3: Beauty
// Mouse trail stamps
// ========================================

const stampContainer = document.getElementById('stampContainer');
const beautyPage = document.querySelector('.page-beauty');
let lastStampTime = 0;
let stampCount = 0;

if (beautyPage && stampContainer) {
  beautyPage.addEventListener('mousemove', (e) => {
    const now = Date.now();
    if (now - lastStampTime < 150) return;
    
    lastStampTime = now;
    stampCount++;
    
    // Random rotation: -20 to 20
    const rotation = Math.random() * 40 - 20;
    // Random scale: 0.7 to 1.2
    const scale = 0.7 + Math.random() * 0.5;
    
    const stamp = document.createElement('div');
    stamp.className = 'stamp';
    stamp.style.left = e.clientX + 'px';
    stamp.style.top = e.clientY + 'px';
    stamp.style.setProperty('--rotation', rotation + 'deg');
    stamp.style.setProperty('--scale', scale);
    stamp.style.zIndex = stampCount;
    
    const img = document.createElement('img');
    img.src = stampImages[Math.floor(Math.random() * stampImages.length)];
    stamp.appendChild(img);
    
    stampContainer.appendChild(stamp);
    
    // Keep only last 15 stamps
    while (stampContainer.children.length > 15) {
      stampContainer.removeChild(stampContainer.firstChild);
    }
  });
}

// ========================================
// Page 4: Culture
// Scroll to expand cards
// ========================================

function handleCultureScroll(e) {
  if (cultureScrolling) return;
  
  const cards = document.querySelectorAll('.culture-card');
  const dots = document.querySelectorAll('.culture-dot');
  const hint = document.getElementById('cultureHint');
  
  if (e.deltaY > 0) {
    // Scroll down
    if (cultureExpandCount < cards.length) {
      e.preventDefault();
      e.stopPropagation();
      cultureScrolling = true;
      
      cards[cultureExpandCount].classList.add('expanded');
      dots[cultureExpandCount].classList.add('active');
      cultureExpandCount++;
      
      if (cultureExpandCount === cards.length) {
        hint.textContent = 'Scroll to continue';
      }
      
      setTimeout(() => {
        cultureScrolling = false;
      }, 600);
    } else {
      // All cards expanded, go to next page
      goToPage(5);
    }
  } else if (e.deltaY < 0) {
    // Scroll up
    if (cultureExpandCount > 0) {
      e.preventDefault();
      e.stopPropagation();
      cultureScrolling = true;
      
      cultureExpandCount--;
      cards[cultureExpandCount].classList.remove('expanded');
      dots[cultureExpandCount].classList.remove('active');
      
      hint.textContent = 'Scroll to expand';
      
      setTimeout(() => {
        cultureScrolling = false;
      }, 600);
    } else {
      // No cards expanded, go to previous page
      goToPage(3);
    }
  }
}

function resetCultureCards() {
  cultureExpandCount = 0;
  document.querySelectorAll('.culture-card').forEach(card => {
    card.classList.remove('expanded');
  });
  document.querySelectorAll('.culture-dot').forEach(dot => {
    dot.classList.remove('active');
  });
  const hint = document.getElementById('cultureHint');
  if (hint) hint.textContent = 'Scroll to expand';
}

// ========================================
// Page 5: Video
// Thumbnail carousel
// ========================================

function handleVideoScroll(e) {
  if (videoScrolling) return;
  
  e.preventDefault();
  e.stopPropagation();
  videoScrolling = true;
  
  if (e.deltaY > 0) {
    videoCurrentIndex = (videoCurrentIndex + 1) % videos.length;
  } else {
    videoCurrentIndex = (videoCurrentIndex - 1 + videos.length) % videos.length;
  }
  
  updateVideoDisplay();
  
  setTimeout(() => {
    videoScrolling = false;
  }, 400);
}

function updateVideoDisplay() {
  // Update list items
  document.querySelectorAll('.video-list-item').forEach((item, i) => {
    item.classList.toggle('active', i === videoCurrentIndex);
  });
  
  // Update thumbnails with 4 visible cards [-1, 0, 1, 2]
  const thumbs = document.querySelectorAll('.video-thumb');
  const spacing = 80;
  
  [-1, 0, 1, 2].forEach((offset, i) => {
    const thumb = thumbs[i];
    if (!thumb) return;
    
    const idx = (videoCurrentIndex + offset + videos.length) % videos.length;
    
    // Create or update image
    let img = thumb.querySelector('img');
    if (!img) {
      img = document.createElement('img');
      thumb.appendChild(img);
    }
    img.src = videos[idx].image;
    img.alt = videos[idx].title;
    
    // Position
    thumb.style.transform = `translateY(${offset * spacing}px) scale(${offset === 0 ? 1 : 0.95})`;
    thumb.style.zIndex = offset === 0 ? 10 : 10 - Math.abs(offset);
    thumb.style.opacity = offset === 0 ? 1 : 0.6;
  });
}

// Initialize video display
updateVideoDisplay();

// ========================================
// Top Nav Menu Click
// ========================================

document.querySelectorAll('.top-nav-item').forEach(item => {
  item.addEventListener('click', () => {
    const page = parseInt(item.dataset.page);
    goToPage(page);
    
    // Hide nav after click
    document.getElementById('topNav').classList.remove('show');
  });
});

// VOGUE logo click -> go to hero
document.querySelector('.top-nav-logo').addEventListener('click', () => {
  goToPage(0);
});

// ========================================
// Initialize
// ========================================

updateIndicators();

console.log('VOGUE Magazine 로드 완료!');
