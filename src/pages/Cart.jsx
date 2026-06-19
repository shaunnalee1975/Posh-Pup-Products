import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function Cart() {
  const { items, removeItem, updateQuantity, clearCart, total } = useCart()

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <div className="text-6xl mb-6">🛒</div>
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Your Cart is Empty</h1>
        <p className="text-gray-500 mb-8">Looks like you haven't added anything yet.</p>
        <div className="flex gap-4 justify-center">
          <Link to="/dogs" className="btn-primary">Shop Dogs</Link>
          <Link to="/cats" className="btn-secondary">Shop Cats</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Shopping Cart</h1>
        <button onClick={clearCart} className="text-sm text-gray-400 hover:text-red-500 transition-colors">
          Clear Cart
        </button>
      </div>

      <div className="space-y-4">
        {items.map(item => (
          <div key={item.id} className="bg-white rounded-xl border border-gray-100 p-4 flex items-center gap-4 shadow-sm">
            <Link to={`/product/${item.id}`} className="w-20 h-20 rounded-lg overflow-hidden bg-gray-50 flex-shrink-0">
              <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
            </Link>
            <div className="flex-1 min-w-0">
              <Link to={`/product/${item.id}`} className="font-semibold text-gray-900 hover:text-paw-500 truncate block">
                {item.name}
              </Link>
              <p className="text-sm text-gray-500">{item.unit}</p>
              <p className="text-paw-600 font-bold mt-1">${item.price.toFixed(2)}</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center border border-gray-200 rounded-lg">
                <button
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  className="px-3 py-1 text-gray-500 hover:text-gray-700"
                  disabled={item.quantity <= 1}
                >
                  −
                </button>
                <span className="px-3 py-1 font-medium text-sm">{item.quantity}</span>
                <button
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  className="px-3 py-1 text-gray-500 hover:text-gray-700"
                >
                  +
                </button>
              </div>
              <p className="font-bold text-gray-900 w-20 text-right">
                ${(item.price * item.quantity).toFixed(2)}
              </p>
              <button
                onClick={() => removeItem(item.id)}
                className="text-gray-400 hover:text-red-500 transition-colors p-1"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 bg-white rounded-xl border border-gray-100 p-6 shadow-sm">
        <div className="flex items-center justify-between mb-2">
          <span className="text-gray-600">Subtotal</span>
          <span className="text-xl font-bold text-gray-900">${total.toFixed(2)}</span>
        </div>
        <p className="text-xs text-gray-400 mb-4">{total >= 50 ? '✓ You qualify for free shipping' : 'Add $' + (50 - total).toFixed(2) + ' for free shipping'}</p>
        <button
          onClick={() => alert('Stripe checkout will be connected once the business upgrades to a paid plan. Please visit the Finance tab to set up payments.')}
          className="w-full bg-paw-500 hover:bg-paw-600 text-white font-bold py-3 px-8 rounded-lg transition-colors text-lg"
        >
          Checkout — ${total.toFixed(2)}
        </button>
      </div>

      <div className="mt-6 text-center">
        <Link to="/dogs" className="text-paw-500 hover:text-paw-600 text-sm font-medium">
          ← Continue Shopping
        </Link>
      </div>
    </div>
  )
}