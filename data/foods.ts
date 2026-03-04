import type { FoodInfo } from '@/types'

export const foods: FoodInfo[] = [
  {
    slug: 'pizza',
    name: 'Pizza',
    emoji: '🍕',
    description: 'Leftover pizza reheated well stays crispy and melty. The air fryer and oven deliver the best results.',
    bestMethod: 'air-fryer',
    methodSlugs: ['air-fryer', 'microwave', 'oven', 'stovetop'],
  },
  {
    slug: 'fried-chicken',
    name: 'Fried Chicken',
    emoji: '🍗',
    description: 'Fried chicken needs high, dry heat to restore its crunchy coating. The air fryer is unbeatable here.',
    bestMethod: 'air-fryer',
    methodSlugs: ['air-fryer', 'oven', 'microwave'],
  },
  {
    slug: 'rice',
    name: 'Rice',
    emoji: '🍚',
    description: 'Rice can dry out quickly. Adding a splash of water before reheating keeps it fluffy and separate.',
    bestMethod: 'microwave',
    methodSlugs: ['microwave', 'stovetop'],
  },
  {
    slug: 'pasta',
    name: 'Pasta',
    emoji: '🍝',
    description: 'Pasta reheats well with a little moisture added. Stovetop with a splash of water or pasta water is ideal.',
    bestMethod: 'stovetop',
    methodSlugs: ['microwave', 'stovetop'],
  },
  {
    slug: 'lasagna',
    name: 'Lasagna',
    emoji: '🫕',
    description: 'Lasagna is best reheated slowly in the oven to preserve its layers and prevent the edges from drying out.',
    bestMethod: 'oven',
    methodSlugs: ['oven', 'microwave'],
  },
  {
    slug: 'steak',
    name: 'Steak',
    emoji: '🥩',
    description: 'Steak is notoriously tricky to reheat. A low oven followed by a quick sear gives the best results.',
    bestMethod: 'oven',
    methodSlugs: ['oven', 'stovetop'],
  },
  {
    slug: 'fries',
    name: 'Fries',
    emoji: '🍟',
    description: 'Fries lose their crunch fast. The air fryer brings them back to life better than any other method.',
    bestMethod: 'air-fryer',
    methodSlugs: ['air-fryer', 'oven'],
  },
  {
    slug: 'dumplings',
    name: 'Dumplings',
    emoji: '🥟',
    description: 'Dumplings can be reheated crispy or steamed. The air fryer gives them a satisfying crunch.',
    bestMethod: 'air-fryer',
    methodSlugs: ['air-fryer'],
  },
  {
    slug: 'fish',
    name: 'Fish',
    emoji: '🐟',
    description: 'Fish is delicate. The air fryer reheats it quickly without drying it out or making it rubbery.',
    bestMethod: 'air-fryer',
    methodSlugs: ['air-fryer'],
  },
  {
    slug: 'noodles',
    name: 'Noodles',
    emoji: '🍜',
    description: 'Noodles reheat well in the microwave with a splash of water or broth added to keep them from clumping.',
    bestMethod: 'microwave',
    methodSlugs: ['microwave'],
  },
]

export function getFoodBySlug(slug: string): FoodInfo | undefined {
  return foods.find((f) => f.slug === slug)
}
