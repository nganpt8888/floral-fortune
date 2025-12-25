import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 to-white">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-pink-600">🌸 Floral Fortune</h1>
            </div>
            <nav className="flex space-x-8">
              <Link href="#" className="text-gray-700 hover:text-pink-600 transition-colors">
                Shop
              </Link>
              <Link href="#" className="text-gray-700 hover:text-pink-600 transition-colors">
                Occasions
              </Link>
              <Link href="#" className="text-gray-700 hover:text-pink-600 transition-colors">
                About
              </Link>
              <Link href="#" className="text-gray-700 hover:text-pink-600 transition-colors">
                Contact
              </Link>
            </nav>
            <div className="flex items-center space-x-4">
              <button className="text-gray-700 hover:text-pink-600 transition-colors">
                🛒 Cart
              </button>
              <Link href="/login" className="bg-pink-600 text-white px-4 py-2 rounded-md hover:bg-pink-700 transition-colors">
                Login
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-r from-pink-100 to-purple-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Beautiful Flowers for Every
              <span className="text-pink-600"> Occasion</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Fresh, hand-picked flowers delivered with love. From roses to bouquets, 
              find the perfect arrangement for your special moments.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-pink-600 text-white px-8 py-3 rounded-md text-lg font-semibold hover:bg-pink-700 transition-colors">
                Shop Now
              </button>
              <button className="bg-white text-pink-600 border-2 border-pink-600 px-8 py-3 rounded-md text-lg font-semibold hover:bg-pink-50 transition-colors">
                View Catalog
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Why Choose Floral Fortune?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                🚚
              </div>
              <h3 className="text-xl font-semibold mb-2">Fast Delivery</h3>
              <p className="text-gray-600">Same-day delivery available for orders placed before 2 PM</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                🌹
              </div>
              <h3 className="text-xl font-semibold mb-2">Fresh Flowers</h3>
              <p className="text-gray-600">100% fresh flowers sourced from local and international farms</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                💝
              </div>
              <h3 className="text-xl font-semibold mb-2">Satisfaction Guaranteed</h3>
              <p className="text-gray-600">Love your flowers or we'll make it right</p>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Products Preview */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Popular Arrangements
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1587870355543-098b155be3f1?w=400&h=300&fit=crop"
                alt="Classic Red Rose Bouquet"
                width={400}
                height={300}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="text-xl font-semibold mb-2">Classic Red Rose Bouquet</h3>
                <p className="text-gray-600 mb-4">A dozen long-stemmed red roses with baby's breath</p>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-pink-600">$89.99</span>
                  <button className="bg-pink-600 text-white px-4 py-2 rounded-md hover:bg-pink-700 transition-colors">
                    Order Now
                  </button>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1561181180-b21939635831?w=400&h=300&fit=crop"
                alt="Spring Garden Bouquet"
                width={400}
                height={300}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="text-xl font-semibold mb-2">Spring Garden Bouquet</h3>
                <p className="text-gray-600 mb-4">A colorful mix of seasonal flowers</p>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-pink-600">$64.99</span>
                  <button className="bg-pink-600 text-white px-4 py-2 rounded-md hover:bg-pink-700 transition-colors">
                    Order Now
                  </button>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=300&fit=crop"
                alt="Peace Lily Plant"
                width={400}
                height={300}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="text-xl font-semibold mb-2">Peace Lily Plant</h3>
                <p className="text-gray-600 mb-4">Beautiful peace lily with dark green leaves</p>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-pink-600">$45.99</span>
                  <button className="bg-pink-600 text-white px-4 py-2 rounded-md hover:bg-pink-700 transition-colors">
                    Order Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-2xl font-bold text-pink-400 mb-4">🌸 Floral Fortune</h3>
              <p className="text-gray-400">Your trusted source for beautiful flowers and plants.</p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="#" className="hover:text-pink-400 transition-colors">Shop</Link></li>
                <li><Link href="#" className="hover:text-pink-400 transition-colors">About Us</Link></li>
                <li><Link href="#" className="hover:text-pink-400 transition-colors">Contact</Link></li>
                <li><Link href="#" className="hover:text-pink-400 transition-colors">FAQ</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Categories</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="#" className="hover:text-pink-400 transition-colors">Roses</Link></li>
                <li><Link href="#" className="hover:text-pink-400 transition-colors">Bouquets</Link></li>
                <li><Link href="#" className="hover:text-pink-400 transition-colors">Plants</Link></li>
                <li><Link href="#" className="hover:text-pink-400 transition-colors">Gift Sets</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
              <ul className="space-y-2 text-gray-400">
                <li>📧 hello@floralfortune.com</li>
                <li>📞 (555) 123-4567</li>
                <li>📍 123 Flower Street, Garden City</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Floral Fortune. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
