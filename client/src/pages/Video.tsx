import { PageHeader } from '../components/PageHeader';
import { VideoCard } from '../components/VideoCard';
import { BottomNav } from '../components/BottomNav';
import { videoArticles, pageContent } from '../data/dummyData';

export default function Video() {
  return (
    <div className="min-h-screen bg-white overflow-y-auto pb-24" data-testid="video-page">
      <PageHeader
        title={pageContent.video.title}
        tagline={pageContent.video.tagline}
        image={pageContent.video.image}
      />

      <main className="max-w-7xl mx-auto px-6 md:px-12 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {videoArticles.map((video, index) => (
            <VideoCard key={video.id} video={video} index={index} />
          ))}
        </div>
      </main>

      <BottomNav />
    </div>
  );
}