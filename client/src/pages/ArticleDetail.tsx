import { useParams, Link } from 'wouter';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { BottomNav } from '../components/BottomNav';
import {
  fashionArticles,
  beautyArticles,
  lifeArticles,
  cultureArticles,
  videoArticles,
} from '../data/dummyData';

const allArticles = [
  ...fashionArticles,
  ...beautyArticles,
  ...lifeArticles,
  ...cultureArticles,
  ...videoArticles,
];

export default function ArticleDetail() {
  const { category, slug } = useParams<{ category: string; slug: string }>();
  const article = allArticles.find((a) => a.slug === slug);

  if (!article) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-display text-4xl mb-4">Article Not Found</h1>
          <Link href="/">
            <span className="text-black/60 hover:text-black transition-colors underline">
              Return Home
            </span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white overflow-y-auto pb-24" data-testid="article-detail">
      <header className="relative">
        <div className="h-[70vh] min-h-[500px] relative overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${article.image})` }}
          >
            <div className="absolute inset-0 bg-black/30" />
          </div>

          <div className="absolute top-6 left-6 z-20">
            <Link href={`/${category}`}>
              <motion.button
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center gap-2 text-white/80 hover:text-white transition-colors"
                data-testid="back-category"
              >
                <ArrowLeft className="w-5 h-5" />
                <span className="text-xs tracking-[0.2em] uppercase font-medium">
                  Back to {category}
                </span>
              </motion.button>
            </Link>
          </div>

          <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-16">
            {article.subcategory && (
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-white/60 text-xs tracking-[0.3em] uppercase font-medium"
              >
                {article.subcategory}
              </motion.span>
            )}

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="font-display text-4xl md:text-6xl lg:text-7xl text-white font-bold leading-tight mt-4 max-w-4xl"
              data-testid="article-title"
            >
              {article.title}
            </motion.h1>

            {article.subtitle && (
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="text-white/80 text-xl md:text-2xl font-serif italic mt-4 max-w-2xl"
              >
                {article.subtitle}
              </motion.p>
            )}

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="flex items-center gap-4 mt-8 text-white/60 text-sm"
            >
              {article.author && (
                <>
                  <span className="font-medium text-white">{article.author}</span>
                  <span>·</span>
                </>
              )}
              <time>
                {new Date(article.date).toLocaleDateString('en-US', {
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </time>
            </motion.div>
          </div>
        </div>
      </header>

      <article className="max-w-3xl mx-auto px-6 md:px-12 py-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="prose prose-lg max-w-none"
        >
          <p className="text-xl leading-relaxed font-serif text-black/80 first-letter:text-6xl first-letter:font-display first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:mt-1">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
          </p>

          <p className="text-lg leading-relaxed text-black/70 mt-6">
            Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
          </p>

          <blockquote className="border-l-4 border-black pl-6 my-8 text-xl font-serif italic text-black/80">
            "Fashion is not something that exists in dresses only. Fashion is in the sky, in the street, fashion has to do with ideas, the way we live, what is happening."
          </blockquote>

          <p className="text-lg leading-relaxed text-black/70">
            Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.
          </p>

          <p className="text-lg leading-relaxed text-black/70 mt-6">
            Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet.
          </p>
        </motion.div>
      </article>

      <BottomNav />
    </div>
  );
}