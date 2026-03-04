import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xl">🔥</span>
              <span className="font-bold text-white text-lg">CanIHeatIt</span>
            </div>
            <p className="text-sm leading-relaxed">
              Your go-to guide for safely and effectively reheating any food —
              in any appliance.
            </p>
          </div>

          {/* Foods */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-3 uppercase tracking-wide">
              Popular Foods
            </h3>
            <ul className="space-y-2 text-sm">
              {[
                ['Pizza', 'pizza'],
                ['Fried Chicken', 'fried-chicken'],
                ['Rice', 'rice'],
                ['Pasta', 'pasta'],
                ['Steak', 'steak'],
              ].map(([label, slug]) => (
                <li key={slug}>
                  <Link
                    href={`/foods/${slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Methods */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-3 uppercase tracking-wide">
              Methods
            </h3>
            <ul className="space-y-2 text-sm">
              {[
                ['Air Fryer', 'air-fryer'],
                ['Microwave', 'microwave'],
                ['Oven', 'oven'],
                ['Stovetop', 'stovetop'],
              ].map(([label, slug]) => (
                <li key={slug}>
                  <Link
                    href={`/methods/${slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>© {new Date().getFullYear()} CanIHeatIt. For informational purposes only.</p>
          <p>Always use a food thermometer to verify safe temperatures.</p>
        </div>
      </div>
    </footer>
  )
}
