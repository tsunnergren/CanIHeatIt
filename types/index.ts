export interface TempTableRow {
  method: string
  temperature: string
  time: string
  notes: string
}

export interface FAQ {
  question: string
  answer: string
}

export type Verdict = 'excellent' | 'good' | 'okay' | 'poor'
export type Difficulty = 'easy' | 'medium' | 'hard'

export interface ReheatGuide {
  slug: string
  food: string        // display name e.g. "Pizza"
  foodSlug: string    // url slug e.g. "pizza"
  method: string      // display name e.g. "Air Fryer"
  methodSlug: string  // url slug e.g. "air-fryer"
  title: string
  metaDescription: string
  quickAnswer: string
  verdict: Verdict
  difficulty: Difficulty
  /** 1 = soggy, 5 = very crispy */
  crispinessRating: number
  /** 1 = dry, 5 = very moist */
  moistureRating: number
  bestTemp: string
  bestTime: string
  steps: string[]
  tips: string[]
  safetyNotes: string[]
  temperatureTable: TempTableRow[]
  faq: FAQ[]
  relatedSlugs: string[]
  datePublished: string
  dateModified: string
}

export interface FoodInfo {
  slug: string
  name: string
  emoji: string
  description: string
  bestMethod: string
  methodSlugs: string[]
}

export interface MethodInfo {
  slug: string
  name: string
  emoji: string
  tagline: string
  description: string
  pros: string[]
  cons: string[]
}
