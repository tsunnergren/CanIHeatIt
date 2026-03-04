interface RatingBarProps {
  label: string
  value: number
  max?: number
  colorClass?: string
}

function RatingBar({ label, value, max = 5, colorClass = 'bg-orange-400' }: RatingBarProps) {
  const pct = (value / max) * 100
  return (
    <div>
      <div className="flex justify-between items-center mb-1">
        <span className="text-xs font-medium text-gray-600">{label}</span>
        <span className="text-xs font-semibold text-gray-800">
          {value}/{max}
        </span>
      </div>
      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full ${colorClass} transition-all`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}

interface RatingDisplayProps {
  crispinessRating: number
  moistureRating: number
}

export default function RatingDisplay({ crispinessRating, moistureRating }: RatingDisplayProps) {
  const crispColor =
    crispinessRating >= 4
      ? 'bg-green-400'
      : crispinessRating >= 3
      ? 'bg-yellow-400'
      : 'bg-red-400'

  const moistColor =
    moistureRating >= 4
      ? 'bg-blue-400'
      : moistureRating >= 3
      ? 'bg-sky-300'
      : 'bg-orange-300'

  return (
    <div className="bg-gray-50 rounded-xl p-4 space-y-3">
      <h3 className="text-sm font-semibold text-gray-700 mb-3">Result Ratings</h3>
      <RatingBar
        label="🔥 Crispiness"
        value={crispinessRating}
        colorClass={crispColor}
      />
      <RatingBar
        label="💧 Moisture"
        value={moistureRating}
        colorClass={moistColor}
      />
    </div>
  )
}
