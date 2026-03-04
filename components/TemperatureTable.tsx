import type { TempTableRow } from '@/types'

interface Props {
  rows: TempTableRow[]
  highlightMethod?: string
}

export default function TemperatureTable({ rows, highlightMethod }: Props) {
  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-gray-50 border-b border-gray-200">
            <th className="text-left px-4 py-3 font-semibold text-gray-700">Method</th>
            <th className="text-left px-4 py-3 font-semibold text-gray-700">Temperature</th>
            <th className="text-left px-4 py-3 font-semibold text-gray-700">Time</th>
            <th className="text-left px-4 py-3 font-semibold text-gray-700 hidden sm:table-cell">Notes</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {rows.map((row, i) => {
            const isHighlighted =
              highlightMethod &&
              row.method.toLowerCase().includes(highlightMethod.toLowerCase())
            return (
              <tr
                key={i}
                className={isHighlighted ? 'bg-orange-50' : 'bg-white hover:bg-gray-50'}
              >
                <td className="px-4 py-3 font-medium text-gray-900">
                  {isHighlighted && (
                    <span className="mr-1.5 text-orange-500">★</span>
                  )}
                  {row.method}
                </td>
                <td className="px-4 py-3 text-gray-700 font-mono text-xs sm:text-sm">
                  {row.temperature}
                </td>
                <td className="px-4 py-3 text-gray-700 whitespace-nowrap">
                  {row.time}
                </td>
                <td className="px-4 py-3 text-gray-500 hidden sm:table-cell">
                  {row.notes}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
