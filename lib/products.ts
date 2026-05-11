export interface Product {
  id: string
  name: string
  subtitle: string
  price: number
  originalPrice?: number
  image: string
  category: 'men' | 'women'
  badge?: 'new' | 'bestseller' | 'promo'
  rating: number
  reviews: number
  size: string
  type: string
  topNotes: string[]
  middleNotes: string[]
  baseNotes: string[]
  description: string
}

export interface Bundle {
  id: string
  name: string
  count: number
  price: number
  originalPrice: number
  badge?: 'best-deal' | 'luxury'
  category: 'men' | 'women'
  description: string
}

export const products: Product[] = [
  // MEN COLLECTION
  {
    id: 'midnight-sauvage-essence',
    name: 'Midnight Sauvage Essence',
    subtitle: 'Fresh Spicy Woody',
    price: 25,
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/687722393_959911640101895_8316339255701567257_n-zoOXFDc9qVICnkAJGY9zTA5nOzYzXv.jpg',
    category: 'men',
    badge: 'bestseller',
    rating: 5,
    reviews: 248,
    size: '6cm (9cm with cap)',
    type: 'Extrait de Parfum',
    topNotes: ['Bergamot', 'Pepper', 'Calabrian Bergamot'],
    middleNotes: ['Sichuan Pepper', 'Lavender', 'Geranium'],
    baseNotes: ['Ambroxan', 'Cedar', 'Labdanum'],
    description: 'A bold and magnetic fragrance that captures the essence of wild sophistication. This fresh spicy woody composition opens with an electrifying burst of Calabrian bergamot and pepper, evolving into a heart of aromatic lavender and geranium, before settling into a powerful base of ambroxan and cedar.'
  },
  {
    id: 'ocean-bleu-intense',
    name: 'Ocean Bleu Intense',
    subtitle: 'Aquatic Fresh',
    price: 25,
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/695870959_1507934917467153_8907906700653848723_n-xoWKsIjYFppbVevYX0HPGPATTvmofk.jpg',
    category: 'men',
    badge: 'new',
    rating: 5,
    reviews: 156,
    size: '6cm (9cm with cap)',
    type: 'Eau de Parfum',
    topNotes: ['Grapefruit', 'Lemon', 'Mint'],
    middleNotes: ['Ginger', 'Jasmine', 'Nutmeg'],
    baseNotes: ['Cedar', 'Sandalwood', 'Labdanum'],
    description: 'A refined aquatic composition that embodies timeless elegance. The fresh opening of citrus and mint gives way to a sophisticated heart of ginger and jasmine, concluding with a warm, sensual base of precious woods and labdanum.'
  },
  {
    id: 'royal-aventus-spirit',
    name: 'Royal Aventus Spirit',
    subtitle: 'Fruity Smoky Luxury',
    price: 25,
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/687022041_2012027509383840_3015388878908410391_n-nPsVM5Tin61m90l3DHAQUjUXq8gFdH.jpg',
    category: 'men',
    badge: 'bestseller',
    rating: 5,
    reviews: 312,
    size: '6cm (9cm with cap)',
    type: 'Extrait de Parfum',
    topNotes: ['Pineapple', 'Bergamot', 'Black Currant'],
    middleNotes: ['Birch', 'Jasmine', 'Rose'],
    baseNotes: ['Musk', 'Oak Moss', 'Ambergris'],
    description: 'A legendary composition celebrating success and power. This iconic fruity smoky fragrance opens with a distinctive pineapple and bergamot accord, develops into a smoky birch heart with delicate florals, and concludes with a rich, sophisticated base of musk and ambergris.'
  },
  {
    id: 'aqua-profondo-night',
    name: 'Aqua Profondo Night',
    subtitle: 'Deep Marine Woody',
    price: 25,
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/687722393_959911640101895_8316339255701567257_n-zoOXFDc9qVICnkAJGY9zTA5nOzYzXv.jpg',
    category: 'men',
    rating: 4.5,
    reviews: 89,
    size: '6cm (9cm with cap)',
    type: 'Eau de Parfum',
    topNotes: ['Sea Notes', 'Bergamot', 'Lemon'],
    middleNotes: ['Rosemary', 'Lavender', 'Cypress'],
    baseNotes: ['Patchouli', 'Amber', 'Musk'],
    description: 'Dive into the depths of oceanic elegance. This deep marine woody fragrance captures the mystery of midnight seas with fresh aquatic notes, aromatic herbs, and a powerful woody amber base.'
  },
  {
    id: 'my-self-noir-elegance',
    name: 'My Self Noir Elegance',
    subtitle: 'Modern Masculine',
    price: 25,
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/687022041_2012027509383840_3015388878908410391_n-nPsVM5Tin61m90l3DHAQUjUXq8gFdH.jpg',
    category: 'men',
    badge: 'new',
    rating: 4.5,
    reviews: 67,
    size: '6cm (9cm with cap)',
    type: 'Eau de Parfum',
    topNotes: ['Bergamot', 'Orange Blossom', 'Lavender'],
    middleNotes: ['Vanilla', 'Orris', 'Vetiver'],
    baseNotes: ['Cedarwood', 'Amberwood', 'Cashmeran'],
    description: 'A modern interpretation of masculine elegance. This sophisticated composition blends fresh citrus and lavender with a heart of warm vanilla and iris, resting on a foundation of precious woods and amber.'
  },
  {
    id: 'urban-shadow-elite',
    name: 'Urban Shadow Elite',
    subtitle: 'Dark Spicy Oriental',
    price: 25,
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/695870959_1507934917467153_8907906700653848723_n-xoWKsIjYFppbVevYX0HPGPATTvmofk.jpg',
    category: 'men',
    rating: 4.5,
    reviews: 94,
    size: '6cm (9cm with cap)',
    type: 'Extrait de Parfum',
    topNotes: ['Black Pepper', 'Cardamom', 'Ginger'],
    middleNotes: ['Cinnamon', 'Oud', 'Saffron'],
    baseNotes: ['Leather', 'Tobacco', 'Vanilla'],
    description: 'Step into the shadows of urban sophistication. This dark spicy oriental fragrance opens with an explosive blend of spices, develops into a mysterious heart of oud and saffron, and concludes with a seductive leather and tobacco base.'
  },

  // WOMEN COLLECTION
  {
    id: 'libre-rose-sensation',
    name: 'Libre Rose Sensation',
    subtitle: 'Floral Amber',
    price: 25,
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/688752513_1334361668646552_93908070534564494_n-KmljtKKCjnqSPqAzqL3PGjdjpP97st.jpg',
    category: 'women',
    badge: 'bestseller',
    rating: 5,
    reviews: 287,
    size: '6cm (9cm with cap)',
    type: 'Eau de Parfum',
    topNotes: ['Lavender', 'Mandarin', 'Black Currant'],
    middleNotes: ['Jasmine', 'Orange Blossom', 'Lavender'],
    baseNotes: ['Vanilla', 'Cedar', 'Musk'],
    description: 'A daring floral amber fragrance that celebrates feminine freedom. This bold composition opens with French lavender and mandarin, blooms into a heart of jasmine and orange blossom, and settles into a warm embrace of vanilla and cedar.'
  },
  {
    id: 'amber-rouge-elixir',
    name: 'Amber Rouge Elixir',
    subtitle: 'Sweet Amber Luxury',
    price: 25,
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/684973426_1338312035013713_293397372318108488_n-skYa5Ad6k6kW0ZERHEx3tgko7IlQaO.jpg',
    category: 'women',
    badge: 'bestseller',
    rating: 5,
    reviews: 423,
    size: '6cm (9cm with cap)',
    type: 'Extrait de Parfum',
    topNotes: ['Saffron', 'Jasmine', 'Egyptian Jasmine'],
    middleNotes: ['Ambergris', 'Amberwood', 'Fir Resin'],
    baseNotes: ['Cedar', 'Cashmere Wood', 'Fir Balsam'],
    description: 'An extraordinary amber elixir that transcends time. This opulent fragrance opens with precious saffron and jasmine, unfolds into a luminous amber heart, and concludes with a trail of cedarwood and cashmere that lingers like a beautiful memory.'
  },
  {
    id: 'velvet-good-girl',
    name: 'Velvet Good Girl',
    subtitle: 'Sweet Floral Gourmand',
    price: 25,
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/688752513_1334361668646552_93908070534564494_n-KmljtKKCjnqSPqAzqL3PGjdjpP97st.jpg',
    category: 'women',
    badge: 'new',
    rating: 5,
    reviews: 198,
    size: '6cm (9cm with cap)',
    type: 'Eau de Parfum',
    topNotes: ['Almond', 'Coffee', 'Bergamot'],
    middleNotes: ['Tuberose', 'Jasmine Sambac', 'Orange Blossom'],
    baseNotes: ['Tonka Bean', 'Cocoa', 'Sandalwood'],
    description: 'A seductive gourmand floral that embodies modern femininity. This irresistible composition opens with roasted almonds and coffee, blossoms into a heart of tuberose and jasmine, and concludes with a delicious base of tonka bean and cocoa.'
  },
  {
    id: 'royal-blossom-noir',
    name: 'Royal Blossom Noir',
    subtitle: 'Elegant Floral Musk',
    price: 25,
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/684973426_1338312035013713_293397372318108488_n-skYa5Ad6k6kW0ZERHEx3tgko7IlQaO.jpg',
    category: 'women',
    rating: 4.5,
    reviews: 145,
    size: '6cm (9cm with cap)',
    type: 'Extrait de Parfum',
    topNotes: ['Rose', 'Pink Pepper', 'Pear'],
    middleNotes: ['Peony', 'Magnolia', 'Lily of the Valley'],
    baseNotes: ['White Musk', 'Cedarwood', 'Amber'],
    description: 'A regal floral composition fit for royalty. This elegant fragrance opens with Bulgarian rose and pink pepper, develops into a bouquet of peony and magnolia, and concludes with a sophisticated musk and amber trail.'
  },
  {
    id: 'floral-muse-diamond',
    name: 'Floral Muse Diamond',
    subtitle: 'Sparkling Floral',
    price: 25,
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/686153898_1325116146198434_2157911016024909175_n-4kSXGgyrq0yMdMrKpYWR1qJmhDyfQf.jpg',
    category: 'women',
    badge: 'new',
    rating: 4.5,
    reviews: 76,
    size: '6cm (9cm with cap)',
    type: 'Eau de Parfum',
    topNotes: ['Pear', 'Grapefruit', 'Blackcurrant'],
    middleNotes: ['Freesia', 'Rose', 'Peach'],
    baseNotes: ['Patchouli', 'Musk', 'Vanilla'],
    description: 'A sparkling floral masterpiece that captures the brilliance of diamonds. This effervescent composition opens with juicy pear and grapefruit, blooms into a heart of freesia and rose, and settles into a soft, sensual base of patchouli and vanilla.'
  },
  {
    id: 'golden-petal-aura',
    name: 'Golden Petal Aura',
    subtitle: 'Luminous Floral Oriental',
    price: 25,
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/686153898_1325116146198434_2157911016024909175_n-4kSXGgyrq0yMdMrKpYWR1qJmhDyfQf.jpg',
    category: 'women',
    rating: 4.5,
    reviews: 112,
    size: '6cm (9cm with cap)',
    type: 'Extrait de Parfum',
    topNotes: ['Neroli', 'Mandarin', 'Lychee'],
    middleNotes: ['Ylang Ylang', 'Jasmine', 'Tuberose'],
    baseNotes: ['Sandalwood', 'Benzoin', 'Musk'],
    description: 'Bathe in a golden aura of luminous florals. This radiant oriental composition opens with sparkling neroli and mandarin, blossoms into an intoxicating heart of ylang ylang and jasmine, and concludes with a warm, enveloping base of sandalwood and benzoin.'
  }
]

export const bundles: Bundle[] = [
  // MEN BUNDLES
  {
    id: 'men-3-pack',
    name: '3 Perfumes Collection',
    count: 3,
    price: 59,
    originalPrice: 75,
    category: 'men',
    description: 'Choose any 3 luxury fragrances from our men\'s collection'
  },
  {
    id: 'men-5-pack',
    name: '5 Perfumes Collection',
    count: 5,
    price: 99,
    originalPrice: 125,
    badge: 'best-deal',
    category: 'men',
    description: 'Choose any 5 luxury fragrances from our men\'s collection'
  },
  {
    id: 'men-6-luxury-box',
    name: '6 Perfumes Luxury Box',
    count: 6,
    price: 159,
    originalPrice: 150,
    badge: 'luxury',
    category: 'men',
    description: 'Premium gift box with 6 exclusive men\'s fragrances'
  },
  // WOMEN BUNDLES
  {
    id: 'women-3-pack',
    name: '3 Perfumes Collection',
    count: 3,
    price: 59,
    originalPrice: 75,
    category: 'women',
    description: 'Choose any 3 luxury fragrances from our women\'s collection'
  },
  {
    id: 'women-5-pack',
    name: '5 Perfumes Collection',
    count: 5,
    price: 99,
    originalPrice: 125,
    badge: 'best-deal',
    category: 'women',
    description: 'Choose any 5 luxury fragrances from our women\'s collection'
  },
  {
    id: 'women-6-luxury-box',
    name: '6 Perfumes Luxury Box',
    count: 6,
    price: 159,
    originalPrice: 150,
    badge: 'luxury',
    category: 'women',
    description: 'Premium gift box with 6 exclusive women\'s fragrances'
  }
]

export const getProductsByCategory = (category: 'men' | 'women') => {
  return products.filter(p => p.category === category)
}

export const getProductById = (id: string) => {
  return products.find(p => p.id === id)
}

export const getBundlesByCategory = (category: 'men' | 'women') => {
  return bundles.filter(b => b.category === category)
}

export const getBundleById = (id: string) => {
  return bundles.find(b => b.id === id)
}
