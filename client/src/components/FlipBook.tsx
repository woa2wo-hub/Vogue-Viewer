import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'wouter';
import { BottomNav } from './BottomNav';
import { pageContent } from '../data/dummyData';
import { ChevronRight } from 'lucide-react';

const pages = [
  { key: 'hero', ...pageContent.hero, type: 'hero' as const },
  { key: 'fashion', ...pageContent.fashion, type: 'category' as const, path: '/fashion' },
  { key: 'beauty', ...pageContent.beauty, type: 'category' as const, path: '/beauty' },
  { key: 'life', ...pageContent.life, type: 'category' as const, path: '/life' },
  { key: 'culture', ...pageContent.culture, type: 'category' as const, path: '/culture' },
  { key: 'video', ...pageContent.video, type: 'category' as const, path: '/video' },
];

export function FlipBook() {
  const [currentPage, setCurrentPage] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [direction, setDirection] = useState<'forward' | 'backward'>('forward');
  const [, setLocation] = useLocation();
  const containerRef = useRef<HTMLDivElement>(null);
  const lockTimeout = useRef<NodeJS.Timeout | null>(null);

  const goToPage = useCallback((targetPage: number, animate = true) => {
    if (isAnimating || targetPage === currentPage) return;
    if (targetPage < 0 || targetPage >= pages.length) return;

    setDirection(targetPage > currentPage ? 'forward' : 'backward');
    if (animate) {
      setIsAnimating(true);
      lockTimeout.current = setTimeout(() => {
        setIsAnimating(false);
      }, 800);
    }
    setCurrentPage(targetPage);
  }, [currentPage, isAnimating]);

  const nextPage = useCallback(() => {
    if (currentPage < pages.length - 1) {
      goToPage(currentPage + 1);
    }
  }, [currentPage, goToPage]);

  const prevPage = useCallback(() => {
    if (currentPage > 0) {
      goToPage(currentPage - 1);
    }
  }, [currentPage, goToPage]);

  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (isAnimating) return;

      if (e.deltaY > 30) {
        nextPage();
      } else if (e.deltaY < -30) {
        prevPage();
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (isAnimating) return;
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        e.preventDefault();
        nextPage();
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        e.preventDefault();
        prevPage();
      }
    };

    let touchStartY = 0;
    const handleTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY;
    };

    const handleTouchEnd = (e: TouchEvent) => {
      if (isAnimating) return;
      const deltaY = touchStartY - e.changedTouches[0].clientY;
      if (deltaY > 50) {
        nextPage();
      } else if (deltaY < -50) {
        prevPage();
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
      if (lockTimeout.current) clearTimeout(lockTimeout.current);
    };
  }, [isAnimating, nextPage, prevPage]);

  const handleNavigate = (index: number) => {
    goToPage(index);
  };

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
      className="fixed inset-0 w-screen h-screen overflow-hidden bg-black"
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
                ? 'bg-white scale-125'
                : 'bg-white/30 hover:bg-white/50'
            }`}
            data-testid={`page-indicator-${index}`}
            aria-label={`Go to page ${index + 1}`}
          />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="fixed bottom-24 left-1/2 -translate-x-1/2 z-40 text-white/40 text-xs tracking-widest uppercase"
      >
        Scroll to explore
      </motion.div>

      <BottomNav
        currentPage={currentPage}
        onNavigate={handleNavigate}
        isFlipMode={true}
      />
    </div>
  );
}

interface PageContentProps {
  page: typeof pages[0];
  onExplore: (path?: string) => void;
}

function PageContent({ page, onExplore }: PageContentProps) {
  if (page.type === 'hero') {
    return (
      <div className="relative w-full h-full bg-black flex items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&h=1080&fit=crop)`,
          }}
        >
          <div className="absolute inset-0 bg-black/50" />
        </div>

        <div className="relative z-10 text-center text-white">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="font-display text-[12vw] md:text-[10vw] font-bold tracking-[0.3em] leading-none"
            data-testid="hero-title"
          >
            VOGUE
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="mt-6 text-lg md:text-xl tracking-[0.2em] uppercase font-light"
          >
            {page.subtitle}
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="mt-4 text-sm text-white/60 font-serif italic max-w-md mx-auto"
          >
            {page.description}
          </motion.p>
        </div>

        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-black/30 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-black/60 to-transparent" />
        </div>
      </div>
    );
  }

  if (page.type !== 'category') return null;

  return (
    <div className="relative w-full h-full">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${page.image})` }}
      >
        <div className="absolute inset-0 bg-black/40" />
      </div>

      <div className="relative z-10 h-full flex flex-col justify-end p-8 md:p-16 pb-32">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <span className="text-white/60 text-xs tracking-[0.3em] uppercase font-medium">
            Explore
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="font-display text-[15vw] md:text-[12vw] text-white font-bold tracking-[0.2em] leading-none mt-2"
          data-testid={`page-title-${page.key}`}
        >
          {page.title}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="text-white/80 text-lg md:text-2xl font-serif italic mt-4"
        >
          {page.tagline}
        </motion.p>

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          onClick={() => onExplore(page.path)}
          className="mt-8 inline-flex items-center gap-2 text-white text-sm tracking-[0.2em] uppercase font-medium group w-fit"
          data-testid={`explore-${page.key}`}
        >
          <span className="border-b border-white/30 pb-1 group-hover:border-white transition-colors">
            Enter {page.title}
          </span>
          <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </motion.button>
      </div>

      <div className="absolute top-0 right-0 w-1/3 h-full pointer-events-none page-shadow" />
    </div>
  );
}