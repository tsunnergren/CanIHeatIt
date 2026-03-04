import type { MethodInfo } from '@/types'

export const methods: MethodInfo[] = [
  {
    slug: 'air-fryer',
    name: 'Air Fryer',
    emoji: '💨',
    tagline: 'Best for crispy results',
    description:
      'The air fryer circulates hot air at high speed, making it the best appliance for restoring crunch. It heats food evenly and fast — usually in under 10 minutes.',
    pros: ['Restores crispiness', 'Fast (5–10 min)', 'Even heat distribution', 'No added oil needed'],
    cons: ['Limited capacity', 'Can dry out delicate foods', 'Requires preheating'],
  },
  {
    slug: 'microwave',
    name: 'Microwave',
    emoji: '📡',
    tagline: 'Fastest, best for moist foods',
    description:
      'The microwave is the fastest reheating method but tends to create steam, making foods soggy. It works best for moist dishes like rice, pasta, and soup.',
    pros: ['Very fast (30–90 sec)', 'Great for moist foods', 'Easy to use', 'No preheating'],
    cons: ['Makes crispy foods soggy', 'Can heat unevenly', 'Not ideal for fried foods'],
  },
  {
    slug: 'oven',
    name: 'Oven',
    emoji: '🔥',
    tagline: 'Best for large portions',
    description:
      'The oven provides slow, even heat that works well for casseroles, pizza, and large cuts of meat. It takes longer but delivers consistent results.',
    pros: ['Even heat', 'Good for large portions', 'Preserves texture', 'Good for saucy dishes'],
    cons: ['Slow (15–25 min preheat + cook)', 'Can dry out some foods', 'Uses more energy'],
  },
  {
    slug: 'stovetop',
    name: 'Stovetop',
    emoji: '🍳',
    tagline: 'Best for sauces and pasta',
    description:
      'The stovetop gives you direct control over heat. It is ideal for reheating saucy dishes, pasta, rice, and steak. Adding a splash of liquid prevents drying.',
    pros: ['Full heat control', 'Fast with high heat', 'Great for saucy dishes', 'No preheating'],
    cons: ['Requires attention', 'Easy to burn food', 'Not great for large pieces'],
  },
]

export function getMethodBySlug(slug: string): MethodInfo | undefined {
  return methods.find((m) => m.slug === slug)
}
