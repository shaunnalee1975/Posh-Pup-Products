import { Link } from 'react-router-dom'
import products from '../data/products'
import ProductCard from '../components/ProductCard'

export default function Home() {
  const featured = products.slice(0, 4)

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-paw-50 via-white to-paw-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="flex-1">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight">
                Better Stuff{' '}
                <span className="text-paw-500">for Your Best Friend</span>
              </h1>
              <p className="mt-6 text-lg text-gray-600 max-w-xl">
                We curate the highest-quality food, toys, and accessories for dogs and cats — so you can spend less time shopping and more time loving your pet.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link to="/dogs" className="btn-primary flex items-center space-x-2">
                  <span>🐕</span>
                  <span>Shop Dogs</span>
                </Link>
                <Link to="/cats" className="btn-secondary flex items-center space-x-2">
                  <span>🐈</span>
                  <span>Shop Cats</span>
                </Link>
              </div>
            </div>
            <div className="flex-1">
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-2xl overflow-hidden shadow-lg">
                  <img
                    src="https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=400&q=80"
                    alt="Happy dog"
                    className="w-full h-48 object-cover"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden shadow-lg mt-8">
                  <img
                    src="https://images.unsplash.com/photo-1574158622682-e40e69881006?w=400&q=80"
                    alt="Happy cat"
                    className="w-full h-48 object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="text-4xl mb-4">🖐️</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Curated Just for Your Pet</h3>
              <p className="text-gray-500 text-sm">Recommendations based on breed, size, age, and dietary needs.</p>
            </div>
            <div className="text-center p-6">
              <div className="text-4xl mb-4">🚚</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Free Delivery Over $50</h3>
              <p className="text-gray-500 text-sm">Fast, free shipping on orders over $50. Straight to your door.</p>
            </div>
            <div className="text-center p-6">
              <div className="text-4xl mb-4">♻️</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Auto-Reorder Available</h3>
              <p className="text-gray-500 text-sm">Never run out of food. Set it and forget it with subscription re-ordering.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="section-title">Featured Products</h2>
            <Link to="/dogs" className="text-paw-500 hover:text-paw-600 font-medium text-sm">
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-paw-500">
        <div className="max-w-3xl mx-auto text-center px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Treat Your Pet?
          </h2>
          <p className="text-paw-100 text-lg mb-8">
            Join the Posh Pup Products family and get 15% off your first order.
          </p>
          <Link to="/dogs" className="inline-block bg-white text-paw-600 font-bold py-3 px-8 rounded-lg hover:bg-gray-100 transition-colors shadow-lg">
            Start Shopping
          </Link>
        </div>
      </section>
    </div>
  )
}