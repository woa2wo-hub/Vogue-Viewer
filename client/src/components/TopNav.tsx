import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'wouter';

interface TopNavProps {
  currentPage?: number;
  onNavigate?: (index: number) => void;
  isFlipMode?: boolean;
}

const navItems = [
  { name: 'Fashion', path: '/fashion', pageIndex: 1 },
  { name: 'Beauty', path: '/beauty', pageIndex: 3 },
  { name: 'Life', path: '/life', pageIndex: 2 },
  { name: 'Culture', path: '/culture', pageIndex: 4 },
  { name: 'Video', path: '/video', pageIndex: 5 },
];

export function TopNav({ currentPage = 0, onNavigate, isFlipMode = false }: TopNavProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [location, setLocation] = useLocation();

  const handleClick = (item: typeof navItems[0]) => {
    if (isFlipMode && onNavigate) {
      onNavigate(item.pageIndex);
    } else {
      setLocation(item.path);
    }
  };

  const isActive = (item: typeof navItems[0]) => {
    if (isFlipMode) {
      return currentPage === item.pageIndex;
    }
    return location.startsWith(item.path);
  };

  return (
    <>
      <div
        className="fixed top-0 left-0 right-0 h-16 z-50"
        onMouseEnter={() => setIsVisible(true)}
        onMouseLeave={() => setIsVisible(false)}
        data-testid="top-nav-trigger"
      >
        <AnimatePresence>
          {isVisible && (
            <motion.nav
              initial={{ y: -100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -100, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="absolute inset-0 bg-black/90 backdrop-blur-md"
              data-testid="top-nav"
            >
              <div className="max-w-6xl mx-auto h-full px-6 flex items-center justify-between">
                <span className="font-display text-xl font-bold text-white tracking-[0.1em]">
                  VOGUE
                </span>
                
                <ul className="flex items-center gap-8">
                  {navItems.map((item) => (
                    <li key={item.name}>
                      <button
                        onClick={() => handleClick(item)}
                        className="relative px-2 py-2 group"
                        data-testid={`nav-${item.name.toLowerCase()}`}
                      >
                        <span
                          className={`text-xs tracking-[0.2em] uppercase font-medium transition-colors duration-300 ${
                            isActive(item)
                              ? 'text-white'
                              : 'text-white/50 group-hover:text-white'
                          }`}
                        >
                          {item.name}
                        </span>
                        {isActive(item) && (
                          <motion.div
                            layoutId="top-nav-indicator"
                            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-white rounded-full"
                            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                          />
                        )}
                      </button>
                    </li>
                  ))}
                </ul>

                <button className="flex flex-col gap-1 p-2">
                  <span className="w-5 h-0.5 bg-white"></span>
                  <span className="w-5 h-0.5 bg-white"></span>
                </button>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}