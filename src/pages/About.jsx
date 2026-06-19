export default function About() {
  return (
    <div>
      <section className="bg-gradient-to-r from-paw-50 to-white py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            About Posh Pup Products
          </h1>
          <p className="text-lg text-gray-600">
            We're on a mission to make life better for pets and the people who love them.
          </p>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="prose prose-gray max-w-none">
          <h2 className="text-2xl font-bold text-gray-900">Our Story</h2>
          <p className="text-gray-600 leading-relaxed mt-4">
            Posh Pup Products was born from a simple observation: pet owners deserve better. Too many pet stores are 
            overwhelming, filled with mediocre products and questionable ingredients. We believe your pet 
            deserves quality — carefully selected, honestly described, and delivered straight to your door.
          </p>
          <p className="text-gray-600 leading-relaxed mt-4">
            Every product in our catalog is vetted by our team. We look at ingredient lists, material 
            sourcing, durability, and — most importantly — what real pet owners say. If we wouldn't 
            feed it to our own dogs or cats, we won't sell it.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-12">What Makes Us Different</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6">
            <div className="bg-gray-50 rounded-xl p-6">
              <div className="text-3xl mb-3">🎯</div>
              <h3 className="font-semibold text-gray-900 mb-2">Curated Selection</h3>
              <p className="text-sm text-gray-600">We hand-pick every product. No endless aisles of junk — just the good stuff.</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-6">
              <div className="text-3xl mb-3">📋</div>
              <h3 className="font-semibold text-gray-900 mb-2">Personalized Picks</h3>
              <p className="text-sm text-gray-600">Recommendations tailored to your pet's breed, size, age, and lifestyle.</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-6">
              <div className="text-3xl mb-3">🌱</div>
              <h3 className="font-semibold text-gray-900 mb-2">Quality First</h3>
              <p className="text-sm text-gray-600">No fillers, no by-products, no cheap materials. Only the best for your best friend.</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-6">
              <div className="text-3xl mb-3">📬</div>
              <h3 className="font-semibold text-gray-900 mb-2">Auto-Reorder</h3>
              <p className="text-sm text-gray-600">Set up subscription re-ordering for food and consumables so you never run out.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}