import { verdictColor, verdictIcon, verdictLabel } from '@/lib/utils'
import type { Verdict } from '@/types'

interface Props {
  verdict: Verdict
  size?: 'sm' | 'md' | 'lg'
}

export default function VerdictBadge({ verdict, size = 'md' }: Props) {
  const sizeClass = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-sm px-3 py-1',
    lg: 'text-base px-4 py-1.5',
  }[size]

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-semibold rounded-full border ${verdictColor(verdict)} ${sizeClass}`}
    >
      <span>{verdictIcon(verdict)}</span>
      {verdictLabel(verdict)}
    </span>
  )
}
