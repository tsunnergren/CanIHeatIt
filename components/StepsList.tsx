interface Props {
  steps: string[]
}

export default function StepsList({ steps }: Props) {
  return (
    <ol className="space-y-3">
      {steps.map((step, i) => (
        <li key={i} className="flex gap-4 items-start">
          <span className="flex-shrink-0 w-7 h-7 rounded-full bg-orange-500 text-white text-sm font-bold flex items-center justify-center mt-0.5">
            {i + 1}
          </span>
          <span className="text-gray-700 leading-relaxed">{step}</span>
        </li>
      ))}
    </ol>
  )
}
