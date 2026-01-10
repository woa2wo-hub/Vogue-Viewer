import { Link } from 'wouter';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import type { Article } from '../data/dummyData';

interface VideoCardProps {
  video: Article;
  index?: number;
}

export function VideoCard({ video, index = 0 }: VideoCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group"
      data-testid={`video-card-${video.id}`}
    >
      <Link href={`/video/${video.slug}`}>
        <div className="cursor-pointer hover-lift">
          <div className="relative aspect-video overflow-hidden bg-gray-100">
            <img
              src={video.image}
              alt={video.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-300" />
            
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                whileHover={{ scale: 1.1 }}
                className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center group-hover:bg-white transition-colors"
              >
                <Play className="w-6 h-6 text-black ml-1" fill="currentColor" />
              </motion.div>
            </div>

            <div className="absolute bottom-4 right-4 px-2 py-1 bg-black/70 text-white text-xs font-medium">
              03:24
            </div>
          </div>

          <div className="mt-4">
            <h3 className="font-display text-lg leading-tight group-hover:text-black/70 transition-colors">
              {video.title}
            </h3>
            <time className="text-xs text-black/40 mt-2 block">
              {new Date(video.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
            </time>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}