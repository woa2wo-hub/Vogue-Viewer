import { motion } from 'framer-motion';

interface CategoryTabsProps {
  subcategories: string[];
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function CategoryTabs({ subcategories, activeTab, onTabChange }: CategoryTabsProps) {
  return (
    <div className="flex gap-6 border-b border-black/10 mb-8" data-testid="category-tabs">
      <button
        onClick={() => onTabChange('all')}
        className={`relative pb-3 text-sm tracking-[0.15em] uppercase font-medium transition-colors ${
          activeTab === 'all' ? 'text-black' : 'text-black/40 hover:text-black/70'
        }`}
        data-testid="tab-all"
      >
        All
        {activeTab === 'all' && (
          <motion.div
            layoutId="tab-indicator"
            className="absolute bottom-0 left-0 right-0 h-0.5 bg-black"
          />
        )}
      </button>
      
      {subcategories.map((sub) => (
        <button
          key={sub}
          onClick={() => onTabChange(sub)}
          className={`relative pb-3 text-sm tracking-[0.15em] uppercase font-medium transition-colors ${
            activeTab === sub ? 'text-black' : 'text-black/40 hover:text-black/70'
          }`}
          data-testid={`tab-${sub}`}
        >
          {sub}
          {activeTab === sub && (
            <motion.div
              layoutId="tab-indicator"
              className="absolute bottom-0 left-0 right-0 h-0.5 bg-black"
            />
          )}
        </button>
      ))}
    </div>
  );
}