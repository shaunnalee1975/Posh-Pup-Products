import { useParams, Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import products from '../data/products'

export default function ProductDetail() {
  const { id } = useParams()
  const { addItem, items } = useCart()
  const product = products.find(p => p.id === id)

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Product not found</h2>
        <Link to="/" className="text-paw-500 hover:text-paw-600">Back to home</Link>
      </div>
    )
  }

  const inCart = items.find(i => i.id === product.id)
  const related = products.filter(p => p.pet === product.pet && p.id !== product.id).slice(0, 4)

  return (
    <div>
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <nav className="text-sm text-gray-500 mb-6">
          <Link to="/" className="hover:text-paw-500">Home</Link>
          <span className="mx-2">/</span>
          <Link to={`/${product.pet === 'dog' ? 'dogs' : 'cats'}`} className="hover:text-paw-500">
            {product.pet === 'dog' ? 'Dogs' : 'Cats'}
          </Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="rounded-2xl overflow-hidden bg-gray-50">
            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
          </div>

          <div>
            <div className="flex items-center space-x-2 mb-2">
              <span className="text-sm font-medium text-paw-600 bg-paw-50 px-3 py-1 rounded-full capitalize">
                {product.pet === 'dog' ? '🐕 Dog' : '🐈 Cat'}
              </span>
              {product.rating && (
                <span className="text-sm text-gray-500">★ {product.rating} / 5.0</span>
              )}
            </div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
            <p className="text-sm text-gray-500 mb-4">{product.unit}</p>

            <p className="text-3xl font-bold text-gray-900 mb-6">${product.price.toFixed(2)}</p>

            <button
              onClick={() => addItem(product)}
              className={`w-full py-3 px-8 rounded-lg font-semibold text-lg transition-all ${
                inCart
                  ? 'bg-green-500 hover:bg-green-600 text-white'
                  : 'bg-paw-500 hover:bg-paw-600 text-white'
              }`}
            >
              {inCart ? '✓ Added to Cart — Add Again' : 'Add to Cart'}
            </button>
            <p className="text-xs text-gray-400 mt-2">Free shipping on orders over $50</p>

            <div className="mt-8">
              <h3 className="font-semibold text-gray-900 mb-3">Description</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{product.description}</p>
            </div>

            <div className="mt-6">
              <h3 className="font-semibold text-gray-900 mb-3">Key Features</h3>
              <ul className="space-y-2">
                {product.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                    <span className="text-paw-500 mt-0.5">✓</span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="bg-gray-50 py-12 mt-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">You Might Also Like</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
              {related.map(p => (
                <Link key={p.id} to={`/product/${p.id}`} className="group">
                  <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 p-3">
                    <div className="aspect-square overflow-hidden rounded-lg bg-gray-50 mb-3">
                      <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" loading="lazy" />
                    </div>
                    <p className="font-medium text-sm text-gray-900 truncate">{p.name}</p>
                    <p className="text-paw-600 font-bold mt-1">${p.price.toFixed(2)}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}