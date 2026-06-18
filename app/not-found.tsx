import Link from "next/link"

export default function NotFound() {
  return (
    <main className="p-10 max-w-4xl mx-auto text-center">
      <div className="py-20">
        <h1 className="text-7xl font-bold text-gray-200 mb-4">404</h1>
        <h2 className="text-2xl font-bold mb-3">Page Not Found</h2>
        <p className="text-gray-600 mb-8 max-w-md mx-auto">
          Sorry, the page you are looking for does not exist. Browse our ice machines or use the links below.
        </p>
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <Link
            href="/machines"
            className="bg-blue-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-blue-700 transition-colors"
          >
            Browse All Machines
          </Link>
          <Link
            href="/"
            className="border border-gray-300 px-6 py-3 rounded-xl font-medium hover:bg-gray-50 transition-colors"
          >
            Go Home
          </Link>
        </div>
        <div className="border-t pt-8">
          <h3 className="font-semibold mb-4">Popular Pages</h3>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/machines/flake-ice-machine" className="px-4 py-2 border rounded-lg hover:bg-gray-50 transition-colors text-sm">
              Flake Ice Machines
            </Link>
            <Link href="/machines/cube-ice-machine" className="px-4 py-2 border rounded-lg hover:bg-gray-50 transition-colors text-sm">
              Cube Ice Machines
            </Link>
            <Link href="/machines/tube-ice-machine" className="px-4 py-2 border rounded-lg hover:bg-gray-50 transition-colors text-sm">
              Tube Ice Machines
            </Link>
            <Link href="/industries" className="px-4 py-2 border rounded-lg hover:bg-gray-50 transition-colors text-sm">
              Industries
            </Link>
            <Link href="/brands" className="px-4 py-2 border rounded-lg hover:bg-gray-50 transition-colors text-sm">
              Brands
            </Link>
            <Link href="/tools/ice-production-calculator" className="px-4 py-2 border rounded-lg hover:bg-gray-50 transition-colors text-sm">
              Ice Production Calculator
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}
