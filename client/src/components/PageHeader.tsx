import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';

interface PageHeaderProps {
  title: string;
  tagline?: string;
  image?: string;
}

export function PageHeader({ title, tagline, image }: PageHeaderProps) {
  const handleBack = () => {
    window.history.back();
  };

  return (
    <header className="relative">
      <div className="h-[50vh] min-h-[400px] relative overflow-hidden">
        {image && (
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${image})` }}
          >
            <div className="absolute inset-0 bg-black/40" />
          </div>
        )}

        <div className="absolute top-6 left-6 z-20">
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={handleBack}
            className="flex items-center gap-2 text-white/80 hover:text-white transition-colors"
            data-testid="back-home"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="text-xs tracking-[0.2em] uppercase font-medium">VOGUE</span>
          </motion.button>
        </div>

        <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-16">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="font-display text-[12vw] md:text-[8vw] text-white font-bold tracking-[0.2em] leading-none"
            data-testid="page-header-title"
          >
            {title}
          </motion.h1>

          {tagline && (
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-white/80 text-lg md:text-2xl font-serif italic mt-4"
            >
              {tagline}
            </motion.p>
          )}
        </div>
      </div>
    </header>
  );
}