import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'wouter';

const navItems = [
  { name: 'Fashion', path: '/fashion' },
  { name: 'Beauty', path: '/beauty' },
  { name: 'Life', path: '/life' },
  { name: 'Culture', path: '/culture' },
  { name: 'Video', path: '/video' },
];

export function TopNav({ isDarkBg = true }: { isDarkBg?: boolean }) {
  const [isVisible, setIsVisible] = useState(false);
  const [location, setLocation] = useLocation();
  
  const hintColor = isDarkBg ? 'text-white' : 'text-black';

  const handleClick = (item: typeof navItems[0]) => {
    setLocation(item.path);
  };

  const isActive = (item: typeof navItems[0]) => {
    return location.startsWith(item.path);
  };

  return (
    <>
      <div
        className="fixed top-0 left-0 right-0 h-24 z-[9999]"
        onMouseEnter={() => setIsVisible(true)}
        onMouseLeave={() => setIsVisible(false)}
        data-testid="top-nav-trigger"
      >
        {!isVisible && (
          <motion.div
            className="absolute top-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
          >
            <motion.div
              className={`${hintColor} text-[10px] tracking-[0.3em] uppercase font-medium`}
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              Menu
            </motion.div>
            <motion.div
              className={hintColor}
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 1, repeat: Infinity, ease: 'easeInOut' }}
            >
              <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
                <path d="M1 1L6 6L11 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </motion.div>
          </motion.div>
        )}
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

                <button className="px-5 py-2 bg-white text-black text-xs font-bold tracking-[0.15em] uppercase hover:bg-black hover:text-white transition-colors duration-300">
                  Subscribe
                </button>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}