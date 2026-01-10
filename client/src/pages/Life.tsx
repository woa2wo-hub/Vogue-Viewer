import { useState } from 'react';
import { PageHeader } from '../components/PageHeader';
import { CategoryTabs } from '../components/CategoryTabs';
import { ArticleCard } from '../components/ArticleCard';
import { BottomNav } from '../components/BottomNav';
import { lifeArticles, pageContent } from '../data/dummyData';

const subcategories = ['life', 'travel', 'food'];

export default function Life() {
  const [activeTab, setActiveTab] = useState('all');

  const filteredArticles = activeTab === 'all'
    ? lifeArticles
    : lifeArticles.filter((a) => a.subcategory === activeTab);

  return (
    <div className="min-h-screen bg-white overflow-y-auto pb-24" data-testid="life-page">
      <PageHeader
        title={pageContent.life.title}
        tagline={pageContent.life.tagline}
        image={pageContent.life.image}
      />

      <main className="max-w-7xl mx-auto px-6 md:px-12 py-12">
        <CategoryTabs
          subcategories={subcategories}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />

        <div className="editorial-grid">
          {filteredArticles.map((article, index) => (
            <ArticleCard key={article.id} article={article} index={index} />
          ))}
        </div>
      </main>

      <BottomNav />
    </div>
  );
}