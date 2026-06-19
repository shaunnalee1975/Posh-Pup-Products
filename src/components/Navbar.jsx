import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function Navbar() {
  const { itemCount } = useCart()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2" onClick={() => setMobileOpen(false)}>
            <span className="text-2xl">🐾</span>
            <span className="text-xl font-bold text-gray-900">Posh Pup Products</span>
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/dogs" className="text-gray-600 hover:text-paw-500 font-medium transition-colors">
              Dogs
            </Link>
            <Link to="/cats" className="text-gray-600 hover:text-paw-500 font-medium transition-colors">
              Cats
            </Link>
            <Link to="/about" className="text-gray-600 hover:text-paw-500 font-medium transition-colors">
              About
            </Link>
            <Link to="/contact" className="text-gray-600 hover:text-paw-500 font-medium transition-colors">
              Contact
            </Link>
          </nav>

          <div className="flex items-center space-x-2">
            <Link to="/cart" className="relative p-2 text-gray-600 hover:text-paw-500 transition-colors">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
              </svg>
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-paw-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </Link>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 text-gray-600 hover:text-paw-500 transition-colors"
              aria-label="Toggle menu"
            >
              {mobileOpen ? (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white">
          <div className="px-4 py-3 space-y-2">
            <Link
              to="/dogs"
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2 rounded-lg text-gray-600 hover:bg-paw-50 hover:text-paw-600 font-medium transition-colors"
            >
              🐕 Dogs
            </Link>
            <Link
              to="/cats"
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2 rounded-lg text-gray-600 hover:bg-paw-50 hover:text-paw-600 font-medium transition-colors"
            >
              🐈 Cats
            </Link>
            <Link
              to="/about"
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2 rounded-lg text-gray-600 hover:bg-paw-50 hover:text-paw-600 font-medium transition-colors"
            >
              About
            </Link>
            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2 rounded-lg text-gray-600 hover:bg-paw-50 hover:text-paw-600 font-medium transition-colors"
            >
              Contact
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}