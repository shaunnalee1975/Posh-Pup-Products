import { useState } from 'react'

export default function Contact() {
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
    setTimeout(() => setSent(false), 5000)
  }

  return (
    <div>
      <section className="bg-gradient-to-r from-paw-50 to-white py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Get in Touch
          </h1>
          <p className="text-lg text-gray-600">
            Have a question? We'd love to hear from you.
          </p>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Send Us a Message</h2>
            {sent ? (
              <div className="bg-green-50 border border-green-200 rounded-xl p-6 text-center">
                <div className="text-3xl mb-2">✉️</div>
                <p className="text-green-700 font-medium">Thanks for reaching out! We'll get back to you soon.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                  <input type="text" required className="w-full border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-paw-500 focus:border-transparent" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input type="email" required className="w-full border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-paw-500 focus:border-transparent" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                  <textarea rows={4} required className="w-full border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-paw-500 focus:border-transparent"></textarea>
                </div>
                <button type="submit" className="btn-primary w-full">
                  Send Message
                </button>
              </form>
            )}
          </div>
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Contact Info</h2>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="text-gray-400 mt-0.5">📧</div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Email</p>
                  <p className="text-sm text-gray-500">hello@poshpupproducts.com</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="text-gray-400 mt-0.5">🕐</div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Hours</p>
                  <p className="text-sm text-gray-500">Mon–Fri: 9am – 6pm EST</p>
                  <p className="text-sm text-gray-500">Sat: 10am – 4pm EST</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="text-gray-400 mt-0.5">🐾</div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Customer Support</p>
                  <p className="text-sm text-gray-500">We respond within 24 hours on business days.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}