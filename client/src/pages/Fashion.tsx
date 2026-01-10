import { useState } from 'react';
import { PageHeader } from '../components/PageHeader';
import { CategoryTabs } from '../components/CategoryTabs';
import { ArticleCard } from '../components/ArticleCard';
import { BottomNav } from '../components/BottomNav';
import { fashionArticles, pageContent } from '../data/dummyData';

const subcategories = ['insights', 'items', 'style', 'editorial'];

export default function Fashion() {
  const [activeTab, setActiveTab] = useState('all');

  const filteredArticles = activeTab === 'all'
    ? fashionArticles
    : fashionArticles.filter((a) => a.subcategory === activeTab);

  return (
    <div className="min-h-screen bg-white overflow-y-auto pb-24" data-testid="fashion-page">
      <PageHeader
        title={pageContent.fashion.title}
        tagline={pageContent.fashion.tagline}
        image={pageContent.fashion.image}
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