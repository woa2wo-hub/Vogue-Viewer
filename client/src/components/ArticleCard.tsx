import { Link } from 'wouter';
import { motion } from 'framer-motion';
import type { Article } from '../data/dummyData';

interface ArticleCardProps {
  article: Article;
  index?: number;
}

export function ArticleCard({ article, index = 0 }: ArticleCardProps) {
  const sizeClasses = {
    small: 'col-span-12 md:col-span-4',
    medium: 'col-span-12 md:col-span-6',
    large: 'col-span-12 md:col-span-8',
  };

  const heightClasses = {
    small: 'aspect-square',
    medium: 'aspect-[4/5]',
    large: 'aspect-[16/10]',
  };

  const size = article.size || 'small';

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className={`${sizeClasses[size]} group`}
      data-testid={`article-card-${article.id}`}
    >
      <Link href={`/${article.category}/article/${article.slug}`}>
        <div className="cursor-pointer hover-lift">
          <div className={`relative overflow-hidden ${heightClasses[size]} bg-gray-100`}>
            <img
              src={article.image}
              alt={article.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
            
            {article.featured && (
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 bg-black text-white text-[10px] tracking-[0.2em] uppercase font-medium">
                  Featured
                </span>
              </div>
            )}
          </div>

          <div className="mt-4 space-y-2">
            {article.subcategory && (
              <span className="text-[10px] tracking-[0.2em] uppercase text-black/40 font-medium">
                {article.subcategory}
              </span>
            )}
            
            <h3
              className={`font-display leading-tight group-hover:text-black/70 transition-colors ${
                size === 'large' ? 'text-2xl md:text-3xl' : size === 'medium' ? 'text-xl md:text-2xl' : 'text-lg'
              }`}
            >
              {article.title}
            </h3>
            
            {article.subtitle && (
              <p className="text-sm text-black/60 font-serif italic line-clamp-2">
                {article.subtitle}
              </p>
            )}

            <div className="flex items-center gap-3 text-xs text-black/40">
              {article.author && (
                <>
                  <span className="font-medium">{article.author}</span>
                  <span>·</span>
                </>
              )}
              <time>{new Date(article.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</time>
            </div>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}