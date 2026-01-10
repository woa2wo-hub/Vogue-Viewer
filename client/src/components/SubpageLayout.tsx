import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation, Link } from 'wouter';
import { ChevronRight } from 'lucide-react';
import { Article } from '../data/dummyData';

interface SubpageLayoutProps {
  category: string;
  title: string;
  articles: Article[];
  headerColor?: string;
}

const navItems = [
  { name: 'Fashion', path: '/fashion' },
  { name: 'Beauty', path: '/beauty' },
  { name: 'Life', path: '/life' },
  { name: 'Culture', path: '/culture' },
  { name: 'Video', path: '/video' },
];

export function SubpageLayout({ category, title, articles, headerColor = '#0a5c4a' }: SubpageLayoutProps) {
  const [location, setLocation] = useLocation();
  const [isNavVisible, setIsNavVisible] = useState(false);

  const insightArticles = articles.filter(a => a.subcategory === 'insights' || a.subcategory === 'guide' || a.subcategory === 'art').slice(0, 3);
  const itemArticles = articles.filter(a => a.subcategory === 'items' || a.subcategory === 'wellness' || a.subcategory === 'entertainment').slice(0, 2);
  const styleArticles = articles.filter(a => a.subcategory === 'style' || a.subcategory === 'editorial' || a.subcategory === 'people').slice(0, 4);
  const pictorialArticles = articles.filter(a => a.featured || a.size === 'large').slice(0, 5);

  return (
    <div className="min-h-screen bg-white overflow-y-auto" data-testid={`${category}-page`}>
      <div
        className="fixed top-0 left-0 right-0 h-12 z-[60]"
        onMouseEnter={() => setIsNavVisible(true)}
        onMouseLeave={() => setIsNavVisible(false)}
      >
        <AnimatePresence>
          {isNavVisible && (
            <motion.nav
              initial={{ y: -100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -100, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="fixed top-0 left-0 right-0 h-20 bg-black backdrop-blur-md"
            >
              <div className="max-w-6xl mx-auto h-full px-6 flex items-center justify-between">
                <Link href="/">
                  <span className="font-display text-xl font-bold text-white tracking-[0.1em] cursor-pointer">
                    VOGUE
                  </span>
                </Link>
                
                <ul className="flex items-center gap-8">
                  {navItems.map((item) => (
                    <li key={item.name}>
                      <button
                        onClick={() => setLocation(item.path)}
                        className="relative px-2 py-2 group"
                      >
                        <span
                          className={`text-xs tracking-[0.2em] uppercase font-medium transition-colors duration-300 ${
                            location === item.path
                              ? 'text-white'
                              : 'text-white/50 group-hover:text-white'
                          }`}
                        >
                          {item.name}
                        </span>
                        {location === item.path && (
                          <motion.div
                            layoutId="subpage-nav-indicator"
                            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-white rounded-full"
                            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                          />
                        )}
                      </button>
                    </li>
                  ))}
                </ul>

                <button className="px-5 py-2 bg-white text-black text-xs font-bold tracking-[0.15em] uppercase hover:bg-yellow-400 transition-colors duration-300">
                  Subscribe
                </button>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>

      <header style={{ backgroundColor: headerColor }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="py-16 text-center"
        >
          <h1 className="font-display text-4xl md:text-5xl font-bold text-white tracking-[0.08em]">
            {title}
          </h1>
        </motion.div>
      </header>

      <main className="max-w-6xl mx-auto px-6 pb-32">
        <InsightSection articles={insightArticles} />
        <ItemSection articles={itemArticles} />
        <StyleSection articles={styleArticles} />
        <PictorialSection articles={pictorialArticles.length > 0 ? pictorialArticles : articles.slice(0, 5)} />
      </main>
    </div>
  );
}

function InsightSection({ articles }: { articles: Article[] }) {
  if (articles.length === 0) return null;

  return (
    <section className="py-12 border-b border-black/10">
      <div className="flex items-center justify-between mb-8">
        <h2 className="font-serif text-3xl font-normal tracking-tight">Insight</h2>
        <button className="flex items-center gap-1 text-xs tracking-[0.1em] uppercase text-black/50 hover:text-black transition-colors">
          See All
          <ChevronRight className="w-3 h-3" />
        </button>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {articles.map((article, index) => (
          <motion.article
            key={article.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="group cursor-pointer"
          >
            <div className="aspect-[4/5] overflow-hidden mb-4">
              <img
                src={article.image}
                alt={article.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <span className="text-[10px] tracking-[0.2em] uppercase text-black/40 block mb-2">
              {article.subcategory}
            </span>
            <h3 className="font-serif text-lg leading-tight group-hover:underline">
              독보적인 예감의 화보
            </h3>
            <p className="text-xs text-black/40 mt-2">
              by {article.author || 'VOGUE'} · {new Date(article.date).toLocaleDateString('ko-KR', { month: 'short', day: 'numeric' })}
            </p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function ItemSection({ articles }: { articles: Article[] }) {
  if (articles.length === 0) return null;

  return (
    <section className="py-12 border-b border-black/10">
      <div className="flex items-center justify-between mb-8">
        <h2 className="font-serif text-3xl font-normal tracking-tight">Item</h2>
        <button className="flex items-center gap-1 text-xs tracking-[0.1em] uppercase text-black/50 hover:text-black transition-colors">
          See All
          <ChevronRight className="w-3 h-3" />
        </button>
      </div>

      <div className="grid grid-cols-2 gap-8">
        <motion.article
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="group cursor-pointer"
        >
          <div className="aspect-[3/4] overflow-hidden mb-4">
            <img
              src={articles[0]?.image || 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&h=800&fit=crop'}
              alt={articles[0]?.title || 'Item'}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>
          <span className="text-[10px] tracking-[0.2em] uppercase text-black/40 block mb-2">
            {articles[0]?.subcategory || 'items'}
          </span>
          <h3 className="font-serif text-lg leading-tight group-hover:underline">
            독보적인 예감의 화보
          </h3>
          <p className="text-xs text-black/40 mt-2">
            by {articles[0]?.author || 'VOGUE'} · {articles[0] ? new Date(articles[0].date).toLocaleDateString('ko-KR', { month: 'short', day: 'numeric' }) : '1월 10'}
          </p>
        </motion.article>

        <div className="flex flex-col gap-6">
          {articles.slice(1, 3).map((article, index) => (
            <motion.article
              key={article.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: (index + 1) * 0.1 }}
              className="flex gap-4 group cursor-pointer"
            >
              <div className="w-32 h-32 flex-shrink-0 overflow-hidden">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="flex flex-col justify-center">
                <span className="text-[10px] tracking-[0.2em] uppercase text-black/40 block mb-2">
                  {article.subcategory}
                </span>
                <h3 className="font-serif text-base leading-tight group-hover:underline">
                  독보적인 예감의 화보
                </h3>
                <p className="text-xs text-black/40 mt-2">
                  by {article.author || 'VOGUE'}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function StyleSection({ articles }: { articles: Article[] }) {
  return (
    <section className="py-12 border-b border-black/10">
      <div className="flex items-center justify-between mb-8">
        <h2 className="font-serif text-3xl font-normal tracking-tight">Style</h2>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {[0, 1, 2, 3].map((index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="aspect-[3/4] bg-gray-100 overflow-hidden group cursor-pointer"
          >
            {articles[index] ? (
              <img
                src={articles[index].image}
                alt={articles[index].title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            ) : (
              <div className="w-full h-full bg-gray-200" />
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function PictorialSection({ articles }: { articles: Article[] }) {
  return (
    <section className="py-12">
      <div className="flex items-center justify-between mb-8">
        <h2 className="font-serif text-3xl font-normal tracking-tight">Pictorial</h2>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="col-span-2 row-span-2 aspect-square overflow-hidden group cursor-pointer"
        >
          {articles[0] ? (
            <img
              src={articles[0].image}
              alt={articles[0].title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full bg-gray-200" />
          )}
        </motion.div>

        {[1, 2, 3, 4].map((index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="aspect-square overflow-hidden group cursor-pointer"
          >
            {articles[index] ? (
              <img
                src={articles[index].image}
                alt={articles[index].title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            ) : (
              <div className="w-full h-full bg-gray-200" />
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
}