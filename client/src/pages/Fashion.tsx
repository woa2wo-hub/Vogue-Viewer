import { SubpageLayout } from '../components/SubpageLayout';
import { fashionArticles } from '../data/dummyData';

export default function Fashion() {
  return (
    <SubpageLayout
      category="fashion"
      title="Fashion"
      articles={fashionArticles}
      headerColor="#0a5c4a"
    />
  );
}