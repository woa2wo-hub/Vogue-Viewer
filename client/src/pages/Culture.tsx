import { useState } from 'react';
import { PageHeader } from '../components/PageHeader';
import { CategoryTabs } from '../components/CategoryTabs';
import { ArticleCard } from '../components/ArticleCard';
import { BottomNav } from '../components/BottomNav';
import { cultureArticles, pageContent } from '../data/dummyData';

const subcategories = ['art', 'entertainment', 'people'];

export default function Culture() {
  const [activeTab, setActiveTab] = useState('all');

  const filteredArticles = activeTab === 'all'
    ? cultureArticles
    : cultureArticles.filter((a) => a.subcategory === activeTab);

  const focusArticle = filteredArticles.find((a) => a.subcategory === 'people' && a.featured);

  return (
    <div className="min-h-screen bg-white overflow-y-auto pb-24" data-testid="culture-page">
      <PageHeader
        title={pageContent.culture.title}
        tagline={pageContent.culture.tagline}
        image={pageContent.culture.image}
      />

      <main className="max-w-7xl mx-auto px-6 md:px-12 py-12">
        <CategoryTabs
          subcategories={subcategories}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />

        {focusArticle && activeTab === 'all' && (
          <div className="mb-12 relative group cursor-pointer" data-testid="focus-feature">
            <div className="aspect-[21/9] overflow-hidden bg-gray-100">
              <img
                src={focusArticle.image}
                alt={focusArticle.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
              <span className="text-white/60 text-xs tracking-[0.3em] uppercase font-medium">
                Focus
              </span>
              <h2 className="font-display text-3xl md:text-5xl text-white font-bold mt-2">
                {focusArticle.title}
              </h2>
              {focusArticle.subtitle && (
                <p className="text-white/80 text-lg font-serif italic mt-3 max-w-2xl">
                  {focusArticle.subtitle}
                </p>
              )}
            </div>
          </div>
        )}

        <div className="editorial-grid">
          {filteredArticles
            .filter((a) => !(activeTab === 'all' && a === focusArticle))
            .map((article, index) => (
              <ArticleCard key={article.id} article={article} index={index} />
            ))}
        </div>
      </main>

      <BottomNav />
    </div>
  );
}