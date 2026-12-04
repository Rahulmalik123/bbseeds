import type { Product } from '../types'

export const products: Product[] = [
  {
    id: 1,
    name: 'Wheat Seed (DBW 187)',
    variety: 'Karan Vandana',
    category: 'Wheat',
    image: '/hero-wheat-field.jpg',
    packImage: '/seed-packets/image.png',
    description:
      'DBW 187 (Karan Vandana) is a high-yielding, lab-tested wheat seed variety from Bhalsi Brother Seeds. Known for strong tillering, uniform grain filling, and dependable germination across North Indian plains.',
    features: [
      'Lab-tested high germination rate',
      'Strong tillering and uniform crop stand',
      'Bold, golden-amber grain quality',
      'Suitable for timely irrigated sowing',
    ],
    weight: '40 kg',
    rating: 4.9,
    reviewCount: 34,
    tag: 'Bestseller',
  },
  {
    id: 2,
    name: 'Wheat Seed (HD 2967)',
    variety: 'HD 2967',
    category: 'Wheat',
    image: '/hero-field-sowing.jpg',
    packImage: '/seed-packets/image.png',
    description:
      'HD 2967 is a trusted, widely adapted wheat variety offering healthy vegetative growth, strong straw strength, and consistent grain yield in Haryana and surrounding regions.',
    features: [
      'Certified purity and high germination',
      'Good tolerance to lodging and rust',
      'Consistent performance in varied soils',
      '40 kg farmer-ready moisture-safe bag',
    ],
    weight: '40 kg',
    rating: 4.8,
    reviewCount: 28,
  },
  {
    id: 3,
    name: 'Wheat Seed (WH 1105)',
    variety: 'WH 1105',
    category: 'Wheat',
    image: '/hero-seed-in-hand.jpg',
    packImage: '/seed-packets/image.png',
    description:
      'WH 1105 is a high-potential wheat seed variety developed for irrigated timely-sown conditions, delivering plump grains and healthy crop vigor from germination to harvest.',
    features: [
      'Vigorous early emergence and root growth',
      'High tillering and heavy ear heads',
      'Cleaned, graded, and lab-tested seed lot',
    ],
    weight: '40 kg',
    rating: 4.8,
    reviewCount: 21,
    tag: 'New',
  },
  {
    id: 4,
    name: 'Paddy Seed (PB 1121)',
    variety: 'Pusa Basmati 1121',
    category: 'Paddy',
    image: '/hero-farmers-planting.webp',
    packImage: '/seed-packets/image%20copy.png',
    description:
      'Pusa Basmati 1121 is a premier extra-long slender grain Basmati paddy variety prized for its aroma, elongation after cooking, and strong market demand.',
    features: [
      'Extra-long slender aromatic grains',
      'High germination and uniform nursery growth',
      'Strong market value and milling recovery',
    ],
    weight: '40 kg',
    rating: 4.9,
    reviewCount: 31,
    tag: 'Bestseller',
  },
  {
    id: 5,
    name: 'Paddy Seed (PR 126)',
    variety: 'PR 126',
    category: 'Paddy',
    image: '/hero-field-sowing.jpg',
    packImage: '/seed-packets/image%20copy.png',
    description:
      'PR 126 is a short-duration, high-yielding non-Basmati paddy variety that matures quickly, saves irrigation water, and fits well into paddy-wheat crop rotation.',
    features: [
      'Early maturity for timely wheat sowing',
      'Water-efficient short-duration crop',
      'Lab-tested purity and healthy seedling vigor',
    ],
    weight: '40 kg',
    rating: 4.8,
    reviewCount: 24,
    tag: 'New',
  },
  {
    id: 6,
    name: 'Paddy Seed (PB 1509)',
    variety: 'Pusa Basmati 1509',
    category: 'Paddy',
    image: '/hero-seed-in-hand.jpg',
    packImage: '/seed-packets/image%20copy.png',
    description:
      'Pusa Basmati 1509 is an early-maturing, semi-dwarf Basmati paddy variety with strong resistance to lodging and excellent grain quality.',
    features: [
      'Early maturing semi-dwarf plant type',
      'Long slender grains with pleasant aroma',
      'Clean, graded seed for uniform transplanting',
    ],
    weight: '40 kg',
    rating: 4.7,
    reviewCount: 19,
  },
]

export const productCategories = ['All seeds', 'Wheat', 'Paddy']
