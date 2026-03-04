import type { Verdict, Difficulty } from '@/types'

export function slugToTitle(slug: string): string {
  return slug
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}

export function verdictLabel(verdict: Verdict): string {
  const labels: Record<Verdict, string> = {
    excellent: 'Excellent',
    good: 'Good',
    okay: 'Okay',
    poor: 'Poor',
  }
  return labels[verdict]
}

export function verdictColor(verdict: Verdict): string {
  const colors: Record<Verdict, string> = {
    excellent: 'bg-green-100 text-green-800 border-green-200',
    good: 'bg-blue-100 text-blue-800 border-blue-200',
    okay: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    poor: 'bg-red-100 text-red-800 border-red-200',
  }
  return colors[verdict]
}

export function verdictBgColor(verdict: Verdict): string {
  const colors: Record<Verdict, string> = {
    excellent: 'bg-green-50 border-green-200',
    good: 'bg-blue-50 border-blue-200',
    okay: 'bg-yellow-50 border-yellow-200',
    poor: 'bg-red-50 border-red-200',
  }
  return colors[verdict]
}

export function verdictIcon(verdict: Verdict): string {
  const icons: Record<Verdict, string> = {
    excellent: '✅',
    good: '👍',
    okay: '⚠️',
    poor: '❌',
  }
  return icons[verdict]
}

export function difficultyLabel(difficulty: Difficulty): string {
  const labels: Record<Difficulty, string> = {
    easy: 'Easy',
    medium: 'Medium',
    hard: 'Hard',
  }
  return labels[difficulty]
}

export function difficultyColor(difficulty: Difficulty): string {
  const colors: Record<Difficulty, string> = {
    easy: 'bg-green-100 text-green-700',
    medium: 'bg-yellow-100 text-yellow-700',
    hard: 'bg-red-100 text-red-700',
  }
  return colors[difficulty]
}

export function ratingDots(rating: number, max = 5): string {
  return '●'.repeat(rating) + '○'.repeat(max - rating)
}

export function absoluteUrl(path: string): string {
  const base =
    process.env.NEXT_PUBLIC_SITE_URL ?? 'https://caniheitit.com'
  return `${base}${path}`
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}
