import { SubpageLayout } from '../components/SubpageLayout';
import { cultureArticles } from '../data/dummyData';

export default function Culture() {
  return (
    <SubpageLayout
      category="culture"
      title="Culture"
      articles={cultureArticles}
      headerColor="#1a1a2e"
    />
  );
}