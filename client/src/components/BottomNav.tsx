import { useLocation } from 'wouter';
import { motion } from 'framer-motion';

interface BottomNavProps {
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

export function BottomNav({ currentPage = 0, onNavigate, isFlipMode = false }: BottomNavProps) {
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
    <motion.nav
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.5, duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="fixed bottom-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-t border-black/5"
      data-testid="bottom-nav"
    >
      <div className="max-w-4xl mx-auto px-6">
        <ul className="flex justify-between items-center h-16">
          {navItems.map((item) => (
            <li key={item.name}>
              <button
                onClick={() => handleClick(item)}
                className="relative px-4 py-2 group"
                data-testid={`nav-${item.name.toLowerCase()}`}
              >
                <span
                  className={`text-xs tracking-[0.2em] uppercase font-medium transition-colors duration-300 ${
                    isActive(item)
                      ? 'text-black'
                      : 'text-black/50 group-hover:text-black'
                  }`}
                >
                  {item.name}
                </span>
                {isActive(item) && (
                  <motion.div
                    layoutId="nav-indicator"
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-black rounded-full"
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  />
                )}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </motion.nav>
  );
}