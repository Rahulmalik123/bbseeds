import type { Product } from '../types'

export const products: Product[] = [
  {
    id: 1,
    name: 'Heirloom Tomato',
    variety: 'Brandywine Pink',
    category: 'Vegetables',
    image:
      'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?auto=format&fit=crop&w=700&q=85',
    packImage: '/seed-packets/heirloom-tomato.svg',
    description:
      'Brandywine Pink is a classic heirloom tomato variety, known for its large, rosy-pink fruits and rich, full flavor. It brings a distinctive harvest to home vegetable gardens and is a flavorful choice for fresh, seasonal meals.',
    features: [
      'Large, rosy-pink fruits',
      'Rich, full flavor',
      'A distinctive choice for home vegetable gardens',
      'Enjoy fresh in seasonal meals',
    ],
    weight: '1.5 g',
    rating: 4.8,
    reviewCount: 24,
    tag: 'Bestseller',
  },
  {
    id: 2,
    name: 'Garden Zinnia',
    variety: 'Queen Lime Orange',
    category: 'Flowers',
    image:
      'https://images.unsplash.com/photo-1508610048659-a06b669e3321?auto=format&fit=crop&w=700&q=85',
    packImage: '/seed-packets/garden-zinnia.svg',
    description:
      'Queen Lime Orange zinnia brings striking lime-and-orange blooms to garden beds. Its distinctive flowers also make a bright, cheerful choice for fresh-cut arrangements.',
    features: [
      'Striking lime-and-orange blooms',
      'Brings color to garden beds',
      'Suitable for fresh-cut arrangements',
    ],
    weight: '2 g',
    rating: 4.9,
    reviewCount: 18,
    tag: 'New',
  },
  {
    id: 3,
    name: 'Sweet Basil',
    variety: 'Genovese',
    category: 'Herbs',
    image:
      'https://images.unsplash.com/photo-1618375569909-3c8616cf7733?auto=format&fit=crop&w=700&q=85',
    packImage: '/seed-packets/sweet-basil.svg',
    description:
      'Genovese basil is an aromatic herb variety suited to home herb gardens. Its fragrant leaves add fresh flavor to everyday cooking, from salads and sauces to other favorite dishes.',
    features: [
      'Aromatic Genovese variety',
      'Fragrant leaves for everyday cooking',
      'Use in salads, sauces, and other dishes',
    ],
    weight: '1.5 g',
    rating: 4.7,
    reviewCount: 16,
  },
  {
    id: 4,
    name: 'Rainbow Carrot',
    variety: 'Cosmic Purple Mix',
    category: 'Vegetables',
    image:
      'https://images.unsplash.com/photo-1445282768818-728615cc910a?auto=format&fit=crop&w=700&q=85',
    packImage: '/seed-packets/rainbow-carrot.svg',
    description:
      'Cosmic Purple Mix brings distinctive color to the vegetable garden and harvest. A vibrant choice for home growers, these carrots add visual interest and variety to fresh meals.',
    features: [
      'Cosmic Purple Mix variety',
      'Distinctive color for the garden and harvest',
      'A colorful addition to fresh meals',
    ],
    weight: '5 g',
    rating: 4.8,
    reviewCount: 21,
  },
  {
    id: 5,
    name: 'Garden Cucumber',
    variety: 'Marketmore 76',
    category: 'Vegetables',
    image:
      'https://images.unsplash.com/photo-1604977042946-1eecc30f269e?auto=format&fit=crop&w=700&q=85',
    packImage: '/seed-packets/garden-cucumber.svg',
    description:
      'Marketmore 76 is a classic cucumber variety for home vegetable gardens. Its crisp fruits are a refreshing addition to salads and seasonal meals.',
    features: [
      'Classic Marketmore 76 variety',
      'Crisp fruits for fresh eating',
      'A versatile choice for home vegetable gardens',
    ],
    weight: '2 g',
    rating: 4.8,
    reviewCount: 19,
  },
  {
    id: 6,
    name: 'Garden Sunflower',
    variety: 'Giant Single',
    category: 'Flowers',
    image:
      'https://images.unsplash.com/photo-1597848212624-e6fe25c6f3a5?auto=format&fit=crop&w=700&q=85',
    packImage: '/seed-packets/garden-sunflower.svg',
    description:
      'Giant Single sunflower brings bright, sunny blooms to garden spaces. Its bold flowers make a cheerful seasonal feature in beds and borders.',
    features: [
      'Large, bright sunflower blooms',
      'A cheerful feature for beds and borders',
      'Adds a sunny touch to the garden',
    ],
    weight: '3 g',
    rating: 4.9,
    reviewCount: 22,
  },
]

export const productCategories = ['All seeds', 'Vegetables', 'Flowers', 'Herbs']
