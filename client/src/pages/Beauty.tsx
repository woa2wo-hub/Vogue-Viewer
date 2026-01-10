import { SubpageLayout } from '../components/SubpageLayout';
import { beautyArticles } from '../data/dummyData';

export default function Beauty() {
  return (
    <SubpageLayout
      category="beauty"
      title="Beauty"
      articles={beautyArticles}
      headerColor="#8B4B6B"
    />
  );
}