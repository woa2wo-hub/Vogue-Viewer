export interface Article {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  category: string;
  subcategory?: string;
  image: string;
  author?: string;
  date: string;
  featured?: boolean;
  size?: 'small' | 'medium' | 'large';
}

export const fashionArticles: Article[] = [
  {
    id: 'f1',
    slug: 'spring-2025-runway',
    title: 'Spring 2025: The New Codes of Elegance',
    subtitle: 'From Paris to Milan, the season redefines modern luxury',
    category: 'fashion',
    subcategory: 'editorial',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=1200&fit=crop',
    author: 'Sarah Kim',
    date: '2025-01-08',
    featured: true,
    size: 'large'
  },
  {
    id: 'f2',
    slug: 'minimalist-wardrobe',
    title: 'The Art of Less',
    subtitle: 'Building a capsule collection that transcends seasons',
    category: 'fashion',
    subcategory: 'style',
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&h=800&fit=crop',
    author: 'Ji-Yeon Park',
    date: '2025-01-06',
    size: 'medium'
  },
  {
    id: 'f3',
    slug: 'sustainable-fashion',
    title: 'Fashion Forward, Earth First',
    category: 'fashion',
    subcategory: 'insights',
    image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&h=800&fit=crop',
    date: '2025-01-05',
    size: 'small'
  },
  {
    id: 'f4',
    slug: 'korean-designers',
    title: 'Seoul Style: Rising Stars',
    subtitle: 'Meet the designers redefining K-Fashion',
    category: 'fashion',
    subcategory: 'insights',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&h=900&fit=crop',
    author: 'Min-Ji Lee',
    date: '2025-01-04',
    size: 'medium'
  },
  {
    id: 'f5',
    slug: 'accessories-guide',
    title: 'The Power of Details',
    category: 'fashion',
    subcategory: 'items',
    image: 'https://images.unsplash.com/photo-1611923134239-b9be5816e23c?w=600&h=600&fit=crop',
    date: '2025-01-03',
    size: 'small'
  },
  {
    id: 'f6',
    slug: 'denim-revolution',
    title: 'Blue Notes',
    subtitle: 'The denim renaissance continues',
    category: 'fashion',
    subcategory: 'items',
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&h=800&fit=crop',
    date: '2025-01-02',
    size: 'medium'
  },
  {
    id: 'f7',
    slug: 'street-style-tokyo',
    title: 'Tokyo Streets',
    category: 'fashion',
    subcategory: 'style',
    image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=600&h=800&fit=crop',
    date: '2025-01-01',
    size: 'small'
  },
  {
    id: 'f8',
    slug: 'haute-couture-week',
    title: 'Couture Dreams',
    subtitle: 'The most breathtaking moments from Paris Haute Couture',
    category: 'fashion',
    subcategory: 'editorial',
    image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&h=1000&fit=crop',
    author: 'Eun-Bi Choi',
    date: '2024-12-30',
    featured: true,
    size: 'large'
  }
];

export const beautyArticles: Article[] = [
  {
    id: 'b1',
    slug: 'glass-skin-2025',
    title: 'The New Glass Skin',
    subtitle: 'Beyond dewy: the evolution of K-Beauty\'s signature look',
    category: 'beauty',
    subcategory: 'guide',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&h=1000&fit=crop',
    author: 'Soo-Yeon Han',
    date: '2025-01-08',
    featured: true,
    size: 'large'
  },
  {
    id: 'b2',
    slug: 'red-lip-history',
    title: 'The Power of Red',
    subtitle: 'A century of the iconic lip',
    category: 'beauty',
    subcategory: 'editorial',
    image: 'https://images.unsplash.com/photo-1596704017254-9b121068fb31?w=600&h=800&fit=crop',
    date: '2025-01-07',
    size: 'medium'
  },
  {
    id: 'b3',
    slug: 'wellness-rituals',
    title: 'Morning Rituals',
    category: 'beauty',
    subcategory: 'wellness',
    image: 'https://images.unsplash.com/photo-1552693673-1bf958298935?w=600&h=600&fit=crop',
    date: '2025-01-06',
    size: 'small'
  },
  {
    id: 'b4',
    slug: 'skincare-ingredients',
    title: 'The Science of Glow',
    subtitle: 'Understanding active ingredients',
    category: 'beauty',
    subcategory: 'guide',
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&h=800&fit=crop',
    author: 'Dr. Hye-Jin Kim',
    date: '2025-01-05',
    size: 'medium'
  },
  {
    id: 'b5',
    slug: 'fragrance-layering',
    title: 'Scent Stories',
    category: 'beauty',
    subcategory: 'guide',
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=600&h=800&fit=crop',
    date: '2025-01-04',
    size: 'small'
  },
  {
    id: 'b6',
    slug: 'makeup-trends',
    title: 'Color Theory',
    subtitle: 'The palette of the season',
    category: 'beauty',
    subcategory: 'editorial',
    image: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=600&h=800&fit=crop',
    date: '2025-01-03',
    size: 'medium'
  },
  {
    id: 'b7',
    slug: 'hair-trends',
    title: 'Crown Glory',
    category: 'beauty',
    subcategory: 'guide',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&h=800&fit=crop',
    date: '2025-01-02',
    size: 'small'
  },
  {
    id: 'b8',
    slug: 'clean-beauty',
    title: 'Pure & Simple',
    subtitle: 'The clean beauty movement',
    category: 'beauty',
    subcategory: 'wellness',
    image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=800&h=1000&fit=crop',
    date: '2024-12-30',
    size: 'large'
  }
];

export const lifeArticles: Article[] = [
  {
    id: 'l1',
    slug: 'tokyo-guide',
    title: 'Tokyo: A Design Journey',
    subtitle: 'The intersection of tradition and innovation',
    category: 'life',
    subcategory: 'travel',
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&h=1000&fit=crop',
    author: 'Yuki Tanaka',
    date: '2025-01-08',
    featured: true,
    size: 'large'
  },
  {
    id: 'l2',
    slug: 'interior-minimalism',
    title: 'Living with Less',
    subtitle: 'The beauty of empty space',
    category: 'life',
    subcategory: 'life',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&h=800&fit=crop',
    date: '2025-01-07',
    size: 'medium'
  },
  {
    id: 'l3',
    slug: 'chef-profile',
    title: 'Taste Makers',
    category: 'life',
    subcategory: 'food',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&h=600&fit=crop',
    date: '2025-01-06',
    size: 'small'
  },
  {
    id: 'l4',
    slug: 'paris-weekend',
    title: 'A Weekend in Paris',
    subtitle: 'Beyond the tourist trail',
    category: 'life',
    subcategory: 'travel',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&h=800&fit=crop',
    author: 'Claire Dubois',
    date: '2025-01-05',
    size: 'medium'
  },
  {
    id: 'l5',
    slug: 'korean-cuisine',
    title: 'Seoul Food',
    category: 'life',
    subcategory: 'food',
    image: 'https://images.unsplash.com/photo-1498654896293-37aacf113fd9?w=600&h=800&fit=crop',
    date: '2025-01-04',
    size: 'small'
  },
  {
    id: 'l6',
    slug: 'architectural-digest',
    title: 'Form & Function',
    subtitle: 'Homes that inspire',
    category: 'life',
    subcategory: 'life',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&h=800&fit=crop',
    date: '2025-01-03',
    size: 'medium'
  },
  {
    id: 'l7',
    slug: 'wellness-retreat',
    title: 'Finding Balance',
    category: 'life',
    subcategory: 'life',
    image: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=600&h=800&fit=crop',
    date: '2025-01-02',
    size: 'small'
  },
  {
    id: 'l8',
    slug: 'wine-culture',
    title: 'Vine to Glass',
    subtitle: 'A journey through wine country',
    category: 'life',
    subcategory: 'food',
    image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800&h=1000&fit=crop',
    date: '2024-12-30',
    size: 'large'
  }
];

export const cultureArticles: Article[] = [
  {
    id: 'c1',
    slug: 'contemporary-art',
    title: 'Art Now',
    subtitle: 'The voices shaping contemporary culture',
    category: 'culture',
    subcategory: 'art',
    image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800&h=1000&fit=crop',
    author: 'James Chen',
    date: '2025-01-08',
    featured: true,
    size: 'large'
  },
  {
    id: 'c2',
    slug: 'cinema-review',
    title: 'Screen Time',
    subtitle: 'The films defining this moment',
    category: 'culture',
    subcategory: 'entertainment',
    image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600&h=800&fit=crop',
    date: '2025-01-07',
    size: 'medium'
  },
  {
    id: 'c3',
    slug: 'music-spotlight',
    title: 'Sound & Vision',
    category: 'culture',
    subcategory: 'entertainment',
    image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&h=600&fit=crop',
    date: '2025-01-06',
    size: 'small'
  },
  {
    id: 'c4',
    slug: 'artist-profile',
    title: 'Focus: Lee Ufan',
    subtitle: 'The master of minimalism',
    category: 'culture',
    subcategory: 'people',
    image: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=600&h=800&fit=crop',
    author: 'Min-Ho Park',
    date: '2025-01-05',
    featured: true,
    size: 'medium'
  },
  {
    id: 'c5',
    slug: 'gallery-opening',
    title: 'New Spaces',
    category: 'culture',
    subcategory: 'art',
    image: 'https://images.unsplash.com/photo-1531243269054-5ebf6f34081e?w=600&h=800&fit=crop',
    date: '2025-01-04',
    size: 'small'
  },
  {
    id: 'c6',
    slug: 'book-review',
    title: 'Between the Lines',
    subtitle: 'This season\'s essential reads',
    category: 'culture',
    subcategory: 'entertainment',
    image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600&h=800&fit=crop',
    date: '2025-01-03',
    size: 'medium'
  },
  {
    id: 'c7',
    slug: 'dance-performance',
    title: 'Bodies in Motion',
    category: 'culture',
    subcategory: 'art',
    image: 'https://images.unsplash.com/photo-1508700929628-666bc8bd84ea?w=600&h=800&fit=crop',
    date: '2025-01-02',
    size: 'small'
  },
  {
    id: 'c8',
    slug: 'creative-director',
    title: 'Vision & Voice',
    subtitle: 'A conversation with a creative force',
    category: 'culture',
    subcategory: 'people',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=1000&fit=crop',
    date: '2024-12-30',
    size: 'large'
  }
];

export const videoArticles: Article[] = [
  {
    id: 'v1',
    slug: 'runway-highlights',
    title: 'Runway Highlights: Paris Fashion Week',
    category: 'video',
    image: 'https://images.unsplash.com/photo-1558171813-4c088753af8f?w=800&h=450&fit=crop',
    date: '2025-01-08'
  },
  {
    id: 'v2',
    slug: 'beauty-tutorial',
    title: 'Get the Look: Glass Skin Tutorial',
    category: 'video',
    image: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=800&h=450&fit=crop',
    date: '2025-01-07'
  },
  {
    id: 'v3',
    slug: 'designer-interview',
    title: 'In Conversation: Rising Designer',
    category: 'video',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=450&fit=crop',
    date: '2025-01-06'
  },
  {
    id: 'v4',
    slug: 'travel-diary',
    title: 'Travel Diary: 48 Hours in Tokyo',
    category: 'video',
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&h=450&fit=crop',
    date: '2025-01-05'
  },
  {
    id: 'v5',
    slug: 'backstage-access',
    title: 'Backstage: Milan Fashion Week',
    category: 'video',
    image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&h=450&fit=crop',
    date: '2025-01-04'
  },
  {
    id: 'v6',
    slug: 'chef-table',
    title: 'Chef\'s Table: Seoul Edition',
    category: 'video',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=450&fit=crop',
    date: '2025-01-03'
  },
  {
    id: 'v7',
    slug: 'art-exhibition',
    title: 'Inside the Exhibition: Modern Masters',
    category: 'video',
    image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800&h=450&fit=crop',
    date: '2025-01-02'
  },
  {
    id: 'v8',
    slug: 'wellness-series',
    title: 'Wellness: Morning Routines',
    category: 'video',
    image: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=800&h=450&fit=crop',
    date: '2025-01-01'
  }
];

export const categories = [
  { name: 'Fashion', path: '/fashion', subcategories: ['insights', 'items', 'style', 'editorial'] },
  { name: 'Beauty', path: '/beauty', subcategories: ['guide', 'wellness', 'editorial'] },
  { name: 'Life', path: '/life', subcategories: ['life', 'travel', 'food'] },
  { name: 'Culture', path: '/culture', subcategories: ['art', 'entertainment', 'people'] },
  { name: 'Video', path: '/video', subcategories: ['list'] }
];

export const pageContent = {
  hero: {
    title: 'VOGUE',
    subtitle: 'Where Style Meets Story',
    description: 'The definitive voice in fashion, beauty, culture, and life'
  },
  fashion: {
    title: 'FASHION',
    tagline: 'The Art of Dressing',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&h=1080&fit=crop'
  },
  beauty: {
    title: 'BEAUTY',
    tagline: 'Radiance Redefined',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=1920&h=1080&fit=crop'
  },
  life: {
    title: 'LIFE',
    tagline: 'Living Beautifully',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&h=1080&fit=crop'
  },
  culture: {
    title: 'CULTURE',
    tagline: 'Ideas That Inspire',
    image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=1920&h=1080&fit=crop'
  },
  video: {
    title: 'VIDEO',
    tagline: 'Stories in Motion',
    image: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=1920&h=1080&fit=crop'
  }
};