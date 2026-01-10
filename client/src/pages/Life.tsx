import { SubpageLayout } from '../components/SubpageLayout';
import { lifeArticles } from '../data/dummyData';

export default function Life() {
  return (
    <SubpageLayout
      category="life"
      title="Life"
      articles={lifeArticles}
      headerColor="#2C3E50"
    />
  );
}