import { SubpageLayout } from '../components/SubpageLayout';
import { videoArticles } from '../data/dummyData';

export default function Video() {
  return (
    <SubpageLayout
      category="video"
      title="Video"
      articles={videoArticles}
      headerColor="#1a1a1a"
    />
  );
}