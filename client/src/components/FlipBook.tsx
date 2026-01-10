import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'wouter';
import { TopNav } from './TopNav';

const pages = [
  { key: 'hero', type: 'hero' as const },
  { key: 'fashion', type: 'fashion' as const, path: '/fashion' },
  { key: 'categories', type: 'categories' as const },
  { key: 'beauty', type: 'beauty' as const, path: '/beauty' },
  { key: 'culture', type: 'culture' as const, path: '/culture' },
  { key: 'video', type: 'video' as const, path: '/video' },
];

export function FlipBook() {
  const [currentPage, setCurrentPage] = useState(0);
  const [direction, setDirection] = useState<'forward' | 'backward'>('forward');
  const [, setLocation] = useLocation();
  const containerRef = useRef<HTMLDivElement>(null);
  const isAnimatingRef = useRef(false);
  const currentPageRef = useRef(0);

  currentPageRef.current = currentPage;

  const goToPage = (targetPage: number) => {
    if (isAnimatingRef.current) return;
    if (targetPage === currentPageRef.current) return;
    if (targetPage < 0 || targetPage >= pages.length) return;

    setDirection(targetPage > currentPageRef.current ? 'forward' : 'backward');
    isAnimatingRef.current = true;
    setCurrentPage(targetPage);
    
    setTimeout(() => {
      isAnimatingRef.current = false;
    }, 800);
  };

  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (isAnimatingRef.current) return;

      if (e.deltaY > 20) {
        const next = currentPageRef.current + 1;
        if (next < pages.length) {
          goToPage(next);
        }
      } else if (e.deltaY < -20) {
        const prev = currentPageRef.current - 1;
        if (prev >= 0) {
          goToPage(prev);
        }
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (isAnimatingRef.current) return;
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        e.preventDefault();
        const next = currentPageRef.current + 1;
        if (next < pages.length) goToPage(next);
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const prev = currentPageRef.current - 1;
        if (prev >= 0) goToPage(prev);
      }
    };

    let touchStartY = 0;
    const handleTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY;
    };

    const handleTouchEnd = (e: TouchEvent) => {
      if (isAnimatingRef.current) return;
      const deltaY = touchStartY - e.changedTouches[0].clientY;
      if (deltaY > 50) {
        const next = currentPageRef.current + 1;
        if (next < pages.length) goToPage(next);
      } else if (deltaY < -50) {
        const prev = currentPageRef.current - 1;
        if (prev >= 0) goToPage(prev);
      }
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('wheel', handleWheel, { passive: false });
      container.addEventListener('touchstart', handleTouchStart, { passive: true });
      container.addEventListener('touchend', handleTouchEnd, { passive: true });
    }
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      if (container) {
        container.removeEventListener('wheel', handleWheel);
        container.removeEventListener('touchstart', handleTouchStart);
        container.removeEventListener('touchend', handleTouchEnd);
      }
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleExplore = (path?: string) => {
    if (path) {
      setLocation(path);
    }
  };

  const pageVariants = {
    enter: (dir: 'forward' | 'backward') => ({
      rotateY: dir === 'forward' ? 90 : -90,
      opacity: 0,
      scale: 0.95,
    }),
    center: {
      rotateY: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (dir: 'forward' | 'backward') => ({
      rotateY: dir === 'forward' ? -90 : 90,
      opacity: 0,
      scale: 0.95,
    }),
  };

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 w-screen h-screen overflow-hidden bg-white"
      data-testid="flip-book"
      style={{ perspective: '2500px' }}
    >
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={currentPage}
          custom={direction}
          variants={pageVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            duration: 0.8,
            ease: [0.645, 0.045, 0.355, 1],
          }}
          className="absolute inset-0 w-full h-full"
          style={{
            transformStyle: 'preserve-3d',
            transformOrigin: 'left center',
          }}
        >
          <PageContent
            page={pages[currentPage]}
            onExplore={handleExplore}
          />
        </motion.div>
      </AnimatePresence>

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

      <TopNav />
    </div>
  );
}

interface PageContentProps {
  page: typeof pages[0];
  onExplore: (path?: string) => void;
}

function PageContent({ page, onExplore }: PageContentProps) {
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
    return <CulturePage onExplore={() => onExplore('/culture')} />;
  }

  if (page.type === 'video') {
    return <VideoPage onExplore={() => onExplore('/video')} />;
  }

  return null;
}

function HeroPage() {
  return (
    <div className="relative w-full h-full flex">
      <div className="w-1/2 h-full relative overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1200&h=1600&fit=crop"
          alt="Fashion editorial"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="w-1/2 h-full bg-white flex flex-col justify-between p-12 pb-24">
        <div></div>
        
        <div className="flex flex-col items-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="w-32 h-32 mb-8 overflow-hidden"
          >
            <img
              src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=300&h=300&fit=crop"
              alt="Thumbnail"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="font-display text-[8vw] font-bold tracking-[0.05em] leading-none text-black"
          data-testid="hero-title"
        >
          VOGUE
        </motion.h1>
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
        className="absolute top-[22%] left-[18%]"
      >
        <h2 
          className="font-display text-[4.5vw] font-black tracking-tight cursor-pointer hover:text-black/60 transition-colors"
          onClick={() => onExplore('/fashion')}
        >
          FASHION
        </h2>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.35 }}
        className="absolute top-[20%] right-[15%] cursor-pointer"
        onClick={() => onExplore('/fashion')}
      >
        <CategoryPill 
          imageSrc="https://images.unsplash.com/photo-1509631179647-0177331693ae?w=500&h=180&fit=crop"
          videoSrc="https://cdn.coverr.co/videos/coverr-woman-in-a-photoshoot-5169/1080p.mp4"
          width="280px"
          height="70px"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="absolute top-[42%] left-[15%] cursor-pointer"
        onClick={() => onExplore('/beauty')}
      >
        <PolaroidImages />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.45 }}
        className="absolute top-[45%] right-[18%]"
      >
        <h2 
          className="font-display text-[4.5vw] font-black tracking-tight cursor-pointer hover:text-black/60 transition-colors"
          onClick={() => onExplore('/beauty')}
        >
          BEAUTY
        </h2>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5 }}
        className="absolute top-[65%] left-[15%]"
      >
        <h2 
          className="font-display text-[4.5vw] font-black tracking-tight cursor-pointer hover:text-black/60 transition-colors"
          onClick={() => onExplore('/life')}
        >
          LIVING
        </h2>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.55 }}
        className="absolute top-[68%] right-[12%] cursor-pointer"
        onClick={() => onExplore('/life')}
      >
        <CategoryPill 
          imageSrc="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=500&h=180&fit=crop"
          videoSrc="https://cdn.coverr.co/videos/coverr-a-woman-walking-on-a-field-7447/1080p.mp4"
          width="320px"
          height="80px"
        />
      </motion.div>
    </div>
  );
}

function BeautyPage({ onExplore }: { onExplore: () => void }) {
  return (
    <div className="relative w-full h-full cursor-pointer" onClick={onExplore}>
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(https://images.unsplash.com/photo-1596704017254-9b121068fb31?w=1920&h=1080&fit=crop)`,
          backgroundColor: '#0a5c4a',
        }}
      />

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
    </div>
  );
}

function CulturePage({ onExplore }: { onExplore: () => void }) {
  const images = [
    'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=400&h=500&fit=crop',
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=500&fit=crop',
    'https://images.unsplash.com/photo-1611923134239-b9be5816e23c?w=400&h=500&fit=crop',
  ];

  return (
    <div className="relative w-full h-full bg-white cursor-pointer pb-24" onClick={onExplore}>
      <div className="h-full flex flex-col p-8 md:p-12">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex items-start gap-8 mb-8"
        >
          <h1 className="font-display text-6xl md:text-8xl font-bold tracking-tight">
            CULTURE
          </h1>
          <div className="text-xs text-black/40 leading-relaxed mt-4 font-mono">
            FASHIOFASHI
            <br />
            ONFASHIONFASHIO
            <br />
            NFASHI
          </div>
        </motion.div>

        <div className="flex-1 flex items-center justify-center">
          <div className="grid grid-cols-3 gap-4 md:gap-6 w-full max-w-5xl">
            {images.map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="relative aspect-[4/5] overflow-hidden group"
              >
                <img
                  src={img}
                  alt={`Culture ${i + 1}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className="font-display text-lg font-bold text-white drop-shadow-lg">
                    VOGUE
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function VideoPage({ onExplore }: { onExplore: () => void }) {
  const videoList = [
    'Troya',
    'Versace Fragrance',
    'Hermès Ski',
    'Dior Rouge',
    'Vogue The Independents',
    'Louis Vuitton Cruise',
    'Jacquemus',
  ];

  return (
    <div className="relative w-full h-full bg-white cursor-pointer pb-24" onClick={onExplore}>
      <div className="h-full flex">
        <div className="w-1/2 p-8 md:p-12 flex flex-col">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-display text-6xl md:text-8xl font-bold tracking-tight mb-12"
          >
            VIDEO
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex-1 flex items-center"
          >
            <div className="border border-black/10 rounded-3xl p-6 w-full max-w-md">
              <ul className="space-y-3">
                {videoList.map((item, i) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.05 }}
                    className={`text-lg font-serif ${i === 0 ? 'font-bold' : 'text-black/50'} hover:text-black cursor-pointer transition-colors`}
                  >
                    {item}
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>

        <div className="w-1/2 relative flex items-center justify-center p-8">
          <div className="relative w-full max-w-sm">
            {[0, 1, 2, 3].map((i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 + i * 20 }}
                animate={{ opacity: 1, y: i * 60 }}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="absolute w-full aspect-video rounded-2xl overflow-hidden border-4 border-black/5 shadow-xl"
                style={{
                  zIndex: 4 - i,
                  right: i * 20,
                }}
              >
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&h=340&fit=crop"
                  alt={`Video ${i + 1}`}
                  className="w-full h-full object-cover"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}