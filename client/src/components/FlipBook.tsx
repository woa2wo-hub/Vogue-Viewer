import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useLocation } from 'wouter';
import { TopNav } from './TopNav';
import { IntroPage } from './IntroPage';
import { Mini3DLogo } from './Mini3DLogo';

const pages = [
  { key: 'intro-black', type: 'intro-black' as const },
  { key: 'hero', type: 'hero' as const },
  { key: 'fashion', type: 'fashion' as const, path: '/fashion' },
  { key: 'categories', type: 'categories' as const },
  { key: 'beauty', type: 'beauty' as const, path: '/beauty' },
  { key: 'culture', type: 'culture' as const, path: '/culture' },
  { key: 'video', type: 'video' as const, path: '/video' },
];

export function FlipBook() {
  const [scrollX, setScrollX] = useState(0);
  const [, setLocation] = useLocation();
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollXRef = useRef(0);
  const scrollLockedRef = useRef(false);
  const hasPassedIntroRef = useRef(false);

  const maxScroll = (pages.length - 1) * 100;
  const minScroll = hasPassedIntroRef.current ? 100 : 0;

  const goToPage = (targetPage: number, fromIntro?: boolean) => {
    if (targetPage < 0 || targetPage >= pages.length) return;
    const targetScroll = targetPage * 100;
    setScrollX(targetScroll);
    scrollXRef.current = targetScroll;
    
    if (fromIntro) {
      hasPassedIntroRef.current = true;
      scrollLockedRef.current = true;
      setTimeout(() => {
        scrollLockedRef.current = false;
      }, 100);
    }
  };

  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      // Skip if on intro page (page 0) or scroll is locked
      if (scrollXRef.current < 100 || scrollLockedRef.current) {
        e.preventDefault();
        return;
      }
      
      e.preventDefault();
      
      const delta = e.deltaY * 0.15;
      const currentMinScroll = hasPassedIntroRef.current ? 100 : 0;
      const newScroll = Math.max(currentMinScroll, Math.min(maxScroll, scrollXRef.current + delta));
      
      scrollXRef.current = newScroll;
      setScrollX(newScroll);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (scrollXRef.current < 100 || scrollLockedRef.current) return;
      
      const currentMinScroll = hasPassedIntroRef.current ? 100 : 0;
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        e.preventDefault();
        const newScroll = Math.min(maxScroll, scrollXRef.current + 100);
        scrollXRef.current = newScroll;
        setScrollX(newScroll);
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const newScroll = Math.max(currentMinScroll, scrollXRef.current - 100);
        scrollXRef.current = newScroll;
        setScrollX(newScroll);
      }
    };

    let touchStartX = 0;
    const handleTouchStart = (e: TouchEvent) => {
      touchStartX = e.touches[0].clientX;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (scrollXRef.current < 100 || scrollLockedRef.current) return;
      
      const deltaX = (touchStartX - e.touches[0].clientX) * 0.3;
      const currentMinScroll = hasPassedIntroRef.current ? 100 : 0;
      const newScroll = Math.max(currentMinScroll, Math.min(maxScroll, scrollXRef.current + deltaX));
      scrollXRef.current = newScroll;
      setScrollX(newScroll);
      touchStartX = e.touches[0].clientX;
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('wheel', handleWheel, { passive: false });
      container.addEventListener('touchstart', handleTouchStart, { passive: true });
      container.addEventListener('touchmove', handleTouchMove, { passive: true });
    }
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      if (container) {
        container.removeEventListener('wheel', handleWheel);
        container.removeEventListener('touchstart', handleTouchStart);
        container.removeEventListener('touchmove', handleTouchMove);
      }
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [maxScroll]);

  const handleExplore = (path?: string) => {
    if (path) {
      setLocation(path);
    }
  };

  const currentPage = Math.round(scrollX / 100);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 w-screen h-screen overflow-hidden bg-black"
      data-testid="flip-book"
    >
      {pages.map((page, index) => {
        const pageOffset = index * 100;
        const translateX = pageOffset - scrollX;
        const isVisible = Math.abs(translateX) <= 100;
        
        return (
          <motion.div
            key={page.key}
            className="absolute inset-0 w-full h-full"
            initial={false}
            animate={{
              x: `${translateX}%`,
            }}
            transition={{
              duration: 0.1,
              ease: 'linear',
            }}
            style={{
              zIndex: pages.length - index,
            }}
          >
            {isVisible && (
              <PageContent
                page={page}
                onExplore={handleExplore}
                onGoToNextPage={() => goToPage(currentPage + 1, currentPage === 0)}
                onGoToPrevPage={() => goToPage(currentPage - 1)}
              />
            )}
          </motion.div>
        );
      })}

      <div className="fixed right-8 top-1/2 -translate-y-1/2 z-40 flex flex-col gap-3">
        {pages.map((_, index) => (
          <button
            key={index}
            onClick={() => goToPage(index)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === currentPage
                ? 'bg-black scale-125'
                : 'bg-black/20 hover:bg-black/40'
            }`}
            data-testid={`page-indicator-${index}`}
            aria-label={`Go to page ${index + 1}`}
          />
        ))}
      </div>

      {currentPage > 0 && <TopNav isDarkBg={currentPage !== 1 && currentPage !== 3 && currentPage !== 6} />}
    </div>
  );
}

interface PageContentProps {
  page: typeof pages[0];
  onExplore: (path?: string) => void;
  onGoToNextPage?: () => void;
  onGoToPrevPage?: () => void;
}

function PageContent({ page, onExplore, onGoToNextPage, onGoToPrevPage }: PageContentProps) {
  if (page.type === 'intro-black') {
    return (
      <div className="relative w-full h-full">
        {/* HeroPage underneath */}
        <div className="absolute inset-0 z-0">
          <HeroPage />
        </div>
        {/* IntroPage on top */}
        <div className="absolute inset-0 z-10">
          <IntroPage isDark={true} onTransition={onGoToNextPage} />
        </div>
      </div>
    );
  }

  if (page.type === 'hero') {
    return <HeroPage />;
  }

  if (page.type === 'fashion') {
    return <FashionPage onExplore={() => onExplore('/fashion')} />;
  }

  if (page.type === 'categories') {
    return <CategoriesPage onExplore={onExplore} />;
  }

  if (page.type === 'beauty') {
    return <BeautyPage onExplore={() => onExplore('/beauty')} />;
  }

  if (page.type === 'culture') {
    return <CulturePage 
      onExplore={() => onExplore('/culture')} 
      onScrollComplete={onGoToNextPage}
      onScrollBack={onGoToPrevPage}
    />;
  }

  if (page.type === 'video') {
    return <VideoPage onExplore={() => onExplore('/video')} />;
  }

  return null;
}

function HeroPage() {
  return (
    <div className="relative w-full h-full">
      <div className="absolute left-0 top-0 w-1/2 h-full overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1200&h=1600&fit=crop"
          alt="Fashion editorial"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="absolute right-0 top-0 w-1/2 h-full bg-white" />
      
      <div
        className="absolute left-[75%] -bottom-[200px] -translate-x-1/2 z-10"
        data-testid="hero-title"
      >
        <Mini3DLogo width={1600} height={600} modelPath="/VOGUE_hero.glb" />
      </div>

      <div
        className="absolute left-[75%] top-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 overflow-hidden z-10"
      >
        <img
          src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=300&h=300&fit=crop"
          alt="Thumbnail"
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  );
}

function FashionPage({ onExplore }: { onExplore: () => void }) {
  return (
    <div className="relative w-full h-full cursor-pointer" onClick={onExplore}>
      <video
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        muted
        loop
        playsInline
      >
        <source src="https://cdn.coverr.co/videos/coverr-woman-in-a-photoshoot-5169/1080p.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-black/20" />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="absolute top-8 left-8"
      >
        <span className="font-display text-2xl font-bold text-white tracking-[0.1em]">
          VOGUE
        </span>
      </motion.div>

      <div className="absolute inset-0 flex flex-col items-center justify-end pb-32">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-white/80 text-sm tracking-[0.3em] uppercase mb-4"
        >
          Fashion
        </motion.span>
        
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="font-serif text-white text-center text-2xl md:text-3xl leading-relaxed max-w-2xl px-8"
        >
          사고 싶은 옷이 없는 요즘,
          <br />
          허전한 마음을 달래주는 겨울 액세서리 5
        </motion.h2>
      </div>
    </div>
  );
}

function CategoryPill({ 
  videoSrc, 
  imageSrc,
  width = '280px',
  height = '70px'
}: { 
  videoSrc: string; 
  imageSrc: string;
  width?: string;
  height?: string;
}) {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <div 
      className="rounded-full overflow-hidden relative"
      style={{ width, height }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <img
        src={imageSrc}
        alt=""
        className={`absolute inset-0 w-full h-full object-cover grayscale transition-opacity duration-300 ${isHovered ? 'opacity-0' : 'opacity-100'}`}
      />
      {isHovered && (
        <video
          className="absolute inset-0 w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
        >
          <source src={videoSrc} type="video/mp4" />
        </video>
      )}
    </div>
  );
}

function PolaroidImages() {
  const [isHovered, setIsHovered] = useState(false);
  const images = [
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=140&fit=crop',
    'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&h=140&fit=crop',
    'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&h=140&fit=crop',
    'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100&h=140&fit=crop',
    'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=100&h=140&fit=crop',
  ];

  return (
    <div 
      className="flex gap-1 relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {!isHovered ? (
        images.map((img, i) => (
          <div key={i} className="w-14 h-20 bg-white p-1 shadow-md">
            <img
              src={img}
              alt=""
              className="w-full h-full object-cover"
            />
          </div>
        ))
      ) : (
        <div className="w-72 h-20 rounded-lg overflow-hidden">
          <video
            className="w-full h-full object-cover"
            autoPlay
            muted
            loop
            playsInline
          >
            <source src="https://cdn.coverr.co/videos/coverr-models-backstage-2271/1080p.mp4" type="video/mp4" />
          </video>
        </div>
      )}
    </div>
  );
}

function CategoriesPage({ onExplore }: { onExplore: (path: string) => void }) {
  return (
    <div className="relative w-full h-full bg-white overflow-hidden">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="absolute top-6 left-8"
      >
        <span className="font-display text-xl font-bold text-black tracking-[0.1em]">
          VOGUE
        </span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.3 }}
        className="absolute top-[22%] left-[25%]"
      >
        <h2 
          className="font-display text-[4vw] font-black tracking-tight cursor-pointer hover:text-black/60 transition-colors"
          onClick={() => onExplore('/fashion')}
        >
          FASHION
        </h2>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.35 }}
        className="absolute top-[20%] right-[22%] cursor-pointer"
        onClick={() => onExplore('/fashion')}
      >
        <CategoryPill 
          imageSrc="https://images.unsplash.com/photo-1509631179647-0177331693ae?w=500&h=180&fit=crop"
          videoSrc="https://cdn.coverr.co/videos/coverr-woman-in-a-photoshoot-5169/1080p.mp4"
          width="250px"
          height="65px"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="absolute top-[42%] left-[22%] cursor-pointer"
        onClick={() => onExplore('/beauty')}
      >
        <PolaroidImages />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.45 }}
        className="absolute top-[45%] right-[25%]"
      >
        <h2 
          className="font-display text-[4vw] font-black tracking-tight cursor-pointer hover:text-black/60 transition-colors"
          onClick={() => onExplore('/beauty')}
        >
          BEAUTY
        </h2>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5 }}
        className="absolute top-[65%] left-[22%]"
      >
        <h2 
          className="font-display text-[4vw] font-black tracking-tight cursor-pointer hover:text-black/60 transition-colors"
          onClick={() => onExplore('/life')}
        >
          LIVING
        </h2>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.55 }}
        className="absolute top-[68%] right-[20%] cursor-pointer"
        onClick={() => onExplore('/life')}
      >
        <CategoryPill 
          imageSrc="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=500&h=180&fit=crop"
          videoSrc="https://cdn.coverr.co/videos/coverr-a-woman-walking-on-a-field-7447/1080p.mp4"
          width="280px"
          height="70px"
        />
      </motion.div>
    </div>
  );
}

function BeautyPage({ onExplore }: { onExplore: () => void }) {
  const [stamps, setStamps] = useState<Array<{id: number; x: number; y: number; image: string; rotation: number; scale: number}>>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const lastStampTime = useRef(0);
  const stampId = useRef(0);
  
  const stampImages = [
    '/stock_images/luxury_handbag_desig_47e6dfd4.jpg',
    '/stock_images/luxury_handbag_desig_059caa75.jpg',
    '/stock_images/luxury_handbag_desig_efa438f5.jpg',
    '/stock_images/luxury_handbag_desig_98885208.jpg',
    '/stock_images/luxury_handbag_desig_ac5a1a8a.jpg',
    '/stock_images/luxury_handbag_desig_32e58119.jpg',
  ];

  const handleMouseMove = (e: React.MouseEvent) => {
    const now = Date.now();
    if (now - lastStampTime.current < 150) return;
    
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    lastStampTime.current = now;
    stampId.current += 1;
    
    const newStamp = {
      id: stampId.current,
      x,
      y,
      image: stampImages[Math.floor(Math.random() * stampImages.length)],
      rotation: Math.random() * 40 - 20,
      scale: 0.7 + Math.random() * 0.5,
    };
    
    setStamps(prev => [...prev.slice(-15), newStamp]);
  };

  return (
    <div 
      ref={containerRef}
      className="relative w-full h-full cursor-pointer overflow-hidden" 
      onClick={onExplore}
      onMouseMove={handleMouseMove}
    >
      <img
        src="/beauty-page.png"
        alt="Beauty editorial"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {stamps.map((stamp, index) => (
        <motion.div
          key={stamp.id}
          initial={{ opacity: 0, scale: 0, rotate: stamp.rotation - 20 }}
          animate={{ opacity: 0.9, scale: stamp.scale, rotate: stamp.rotation }}
          exit={{ opacity: 0 }}
          transition={{ 
            type: "spring",
            stiffness: 300,
            damping: 20,
            duration: 0.4 
          }}
          className="absolute pointer-events-none"
          style={{
            left: stamp.x,
            top: stamp.y,
            transform: 'translate(-50%, -50%)',
            zIndex: index + 1,
          }}
        >
          <div className="w-20 h-20 rounded-full overflow-hidden shadow-2xl">
            <img
              src={stamp.image}
              alt=""
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>
      ))}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="absolute top-8 left-8 z-50"
      >
        <span className="font-display text-2xl font-bold text-white tracking-[0.1em]">
          VOGUE
        </span>
      </motion.div>
    </div>
  );
}

function CulturePage({ onExplore, onScrollComplete, onScrollBack }: { onExplore: () => void; onScrollComplete?: () => void; onScrollBack?: () => void }) {
  const [expandedCount, setExpandedCount] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const isScrollingRef = useRef(false);
  
  const cards = [
    {
      title: 'THE MACALLAN 360',
      date: '2025.11',
      category: 'POP-UP',
      image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&h=800&fit=crop',
      bgColor: '#af272f',
      position: { top: '8%', left: '5%' },
    },
    {
      title: 'HANA X G-DRAGON\nINSIDE THE\nGIANT\'S DREAM',
      date: '2025.11',
      category: 'POP-UP',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&h=800&fit=crop',
      bgColor: '#1c8078',
      position: { top: '20%', left: '35%' },
    },
    {
      title: 'MURAKAMI\nTAKASHI X\nCASETIFY\n\'MURAKAMI\nWORLD\'',
      date: '2025.09',
      category: 'POP-UP',
      image: 'https://images.unsplash.com/photo-1611923134239-b9be5816e23c?w=600&h=800&fit=crop',
      bgColor: '#174398',
      position: { top: '35%', right: '5%' },
    },
  ];

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleWheel = (e: WheelEvent) => {
      if (isScrollingRef.current) return;
      
      if (e.deltaY > 0) {
        if (expandedCount < cards.length) {
          e.preventDefault();
          e.stopPropagation();
          isScrollingRef.current = true;
          setExpandedCount(prev => prev + 1);
          setTimeout(() => {
            isScrollingRef.current = false;
          }, 600);
        } else if (onScrollComplete) {
          onScrollComplete();
        }
      } else if (e.deltaY < 0) {
        if (expandedCount > 0) {
          e.preventDefault();
          e.stopPropagation();
          isScrollingRef.current = true;
          setExpandedCount(prev => prev - 1);
          setTimeout(() => {
            isScrollingRef.current = false;
          }, 600);
        } else if (onScrollBack) {
          onScrollBack();
        }
      }
    };

    container.addEventListener('wheel', handleWheel, { passive: false });
    return () => container.removeEventListener('wheel', handleWheel);
  }, [expandedCount, cards.length, onScrollComplete, onScrollBack]);

  return (
    <div ref={containerRef} className="relative w-full h-full bg-black overflow-hidden">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="absolute top-8 left-8 z-50"
      >
        <span className="font-display text-2xl font-bold text-white tracking-[0.1em]">
          VOGUE
        </span>
      </motion.div>

      {cards.map((card, i) => {
        const isExpanded = i < expandedCount;
        
        return (
          <motion.article
            key={card.title}
            className="absolute w-[280px] h-[340px] md:w-[320px] md:h-[400px] rounded-2xl overflow-hidden shadow-2xl cursor-pointer"
            style={{
              backgroundColor: card.bgColor,
              top: card.position.top,
              left: card.position.left,
              right: card.position.right,
              zIndex: i + 1,
            }}
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{
              scale: isExpanded ? 1 : 0.6,
              opacity: 1,
            }}
            transition={{
              type: 'spring',
              stiffness: 200,
              damping: 25,
            }}
            onClick={onExplore}
            data-cursor-hover
          >
            <img
              src={card.image}
              alt={card.title}
              className="absolute inset-0 w-full h-full object-cover"
            />
            
            <div className="absolute top-4 left-4">
              <div className="w-8 h-8 rounded-full bg-[#00D8A3]" />
            </div>
            
            <div className="absolute top-4 right-4 -rotate-12">
              <svg className="w-16 h-16" viewBox="0 0 126 122" fill="none">
                <path d="M26.832 0.0130401L90.4371 0.0130401C107.584 -0.455383 126 11.7106 126 34.1689V86.6192C126 104.081 113.3 116.299 90.4371 116.299H27.486C17.6503 116.156 6.33657 120.515 3.24983 121.66C-0.281607 122.961 -0.294687 120.189 0.280807 119.057C1.58875 116.455 8.87397 109.949 9.18788 90.2234L9.18788 16.8372C9.18788 7.67696 13.491 0.0130401 26.832 0.0130401Z" fill="white"/>
                <text x="63" y="60" textAnchor="middle" fill="#000" fontSize="14" fontWeight="bold">NEW</text>
              </svg>
            </div>
            
            <div className="absolute inset-0 p-5 flex flex-col justify-between text-white">
              <div>
                <div className="text-xs opacity-80 mb-2">{card.date}</div>
                <h2 className="font-display text-xl md:text-2xl font-bold leading-tight whitespace-pre-line">
                  {card.title}
                </h2>
              </div>
              
              <div className="flex items-end justify-between">
                <div className="inline-block px-4 py-2 border border-white/50 text-xs tracking-wider">
                  {card.category}
                </div>
              </div>
            </div>
          </motion.article>
        );
      })}
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="absolute bottom-28 left-1/2 -translate-x-1/2 text-center"
      >
        <p className="text-sm text-white/40">
          {expandedCount < cards.length ? 'Scroll to expand' : 'Scroll to continue'}
        </p>
        <div className="flex gap-2 justify-center mt-3">
          {cards.map((_, i) => (
            <div 
              key={i}
              className={`w-2 h-2 rounded-full transition-colors ${i < expandedCount ? 'bg-white' : 'bg-white/20'}`}
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
}

function VideoPage({ onExplore }: { onExplore: () => void }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const isScrollingRef = useRef(false);
  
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

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleWheel = (e: WheelEvent) => {
      if (isScrollingRef.current) return;
      
      e.preventDefault();
      e.stopPropagation();
      isScrollingRef.current = true;
      
      if (e.deltaY > 0) {
        setCurrentIndex(prev => (prev + 1) % videos.length);
      } else {
        setCurrentIndex(prev => (prev - 1 + videos.length) % videos.length);
      }
      
      setTimeout(() => {
        isScrollingRef.current = false;
      }, 400);
    };

    container.addEventListener('wheel', handleWheel, { passive: false });
    return () => container.removeEventListener('wheel', handleWheel);
  }, [videos.length]);

  return (
    <div 
      ref={containerRef}
      className="relative w-full h-full bg-white cursor-pointer overflow-hidden" 
      onClick={onExplore}
    >
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="absolute top-8 left-10 font-display text-6xl md:text-7xl font-bold tracking-tight text-black"
      >
        VIDEO
      </motion.h1>

      <div className="absolute top-[15%] left-[8%] w-[85%] h-[70%]">
        <div 
          className="w-full h-full rounded-[2rem] border border-black/10 bg-white overflow-hidden flex"
        >
          <div className="w-[35%] h-full p-6 flex flex-col justify-center">
            <div className="space-y-2">
              {videos.map((video, i) => (
                <motion.p
                  key={video.title}
                  animate={{ 
                    opacity: i === currentIndex ? 1 : 0.3,
                    fontWeight: i === currentIndex ? 700 : 400,
                  }}
                  transition={{ duration: 0.3 }}
                  className="font-serif text-sm md:text-base text-black cursor-pointer hover:opacity-80 transition-opacity"
                  style={{ fontStyle: i === currentIndex ? 'normal' : 'italic' }}
                >
                  {video.title}
                </motion.p>
              ))}
            </div>
          </div>
          
          <div className="w-[65%] h-full relative overflow-visible flex items-center justify-center">
            {[-1, 0, 1, 2].map((offset) => {
              const idx = (currentIndex + offset + videos.length) % videos.length;
              const spacing = 80;
              return (
                <motion.div
                  key={`stack-${offset}`}
                  className="absolute overflow-hidden rounded-xl shadow-xl"
                  style={{
                    width: '75%',
                    aspectRatio: '16/9',
                  }}
                  animate={{
                    y: offset * spacing,
                    zIndex: offset === 0 ? 10 : 10 - Math.abs(offset),
                    scale: offset === 0 ? 1 : 0.95,
                    opacity: offset === 0 ? 1 : 0.6,
                  }}
                  transition={{ duration: 0.4, ease: 'easeOut' }}
                >
                  <img
                    src={videos[idx].image}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}