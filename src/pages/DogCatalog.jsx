import { useState } from 'react'
import products from '../data/products'
import ProductCard from '../components/ProductCard'

export default function DogCatalog() {
  const dogProducts = products.filter(p => p.pet === 'dog')
  const categories = ['all', ...new Set(dogProducts.map(p => p.category))]
  const [active, setActive] = useState('all')

  const filtered = active === 'all'
    ? dogProducts
    : dogProducts.filter(p => p.category === active)

  return (
    <div>
      <section className="bg-gradient-to-r from-blue-50 to-paw-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 flex items-center gap-3">
            🐕 Dog Supplies
          </h1>
          <p className="mt-2 text-gray-600">Premium food, treats, toys, and accessories for your canine companion.</p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                active === cat
                  ? 'bg-paw-500 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {cat === 'all' ? 'All Dog Products' : cat.replace('dog-', '').replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <p className="text-gray-500 text-center py-12">No products found in this category yet.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}