import Link from 'next/link'

export default function Header() {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <span className="text-2xl">🔥</span>
            <span className="font-bold text-xl text-gray-900 group-hover:text-orange-600 transition-colors">
              CanIHeatIt
            </span>
          </Link>

          {/* Nav */}
          <nav className="hidden sm:flex items-center gap-6">
            <Link
              href="/foods"
              className="text-sm font-medium text-gray-600 hover:text-orange-600 transition-colors"
            >
              Foods
            </Link>
            <Link
              href="/methods"
              className="text-sm font-medium text-gray-600 hover:text-orange-600 transition-colors"
            >
              Methods
            </Link>
            <Link
              href="/reheat/pizza-in-air-fryer"
              className="text-sm font-medium text-gray-600 hover:text-orange-600 transition-colors"
            >
              Guides
            </Link>
          </nav>

          {/* Mobile nav label */}
          <div className="sm:hidden">
            <Link
              href="/foods"
              className="text-sm font-medium text-gray-600 hover:text-orange-600"
            >
              Browse
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}
