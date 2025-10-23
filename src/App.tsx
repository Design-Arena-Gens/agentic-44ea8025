import './App.css'
import { ChevronRight, Apple } from 'lucide-react'

function App() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-black bg-opacity-80 backdrop-blur-md fixed w-full z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-12">
            <div className="flex items-center space-x-8">
              <Apple className="text-white" size={20} />
              <a href="#" className="text-white text-sm hover:text-gray-300">Store</a>
              <a href="#" className="text-white text-sm hover:text-gray-300">Mac</a>
              <a href="#" className="text-white text-sm hover:text-gray-300">iPad</a>
              <a href="#" className="text-white text-sm hover:text-gray-300">iPhone</a>
              <a href="#" className="text-white text-sm hover:text-gray-300">Watch</a>
              <a href="#" className="text-white text-sm hover:text-gray-300">AirPods</a>
              <a href="#" className="text-white text-sm hover:text-gray-300">TV & Home</a>
              <a href="#" className="text-white text-sm hover:text-gray-300">Entertainment</a>
              <a href="#" className="text-white text-sm hover:text-gray-300">Accessories</a>
              <a href="#" className="text-white text-sm hover:text-gray-300">Support</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section - iPhone 15 Pro */}
      <section className="pt-12 bg-black text-white">
        <div className="max-w-7xl mx-auto px-4 py-16 text-center">
          <h1 className="text-6xl font-semibold mb-2">iPhone 15 Pro</h1>
          <p className="text-3xl mb-6">Titanium. So strong. So light. So Pro.</p>
          <div className="flex justify-center gap-6 mb-12">
            <a href="#" className="text-blue-500 hover:underline flex items-center">
              Learn more <ChevronRight size={16} />
            </a>
            <a href="#" className="text-blue-500 hover:underline flex items-center">
              Buy <ChevronRight size={16} />
            </a>
          </div>
          <div className="relative h-96 flex items-center justify-center">
            <img 
              src="../images/iphone-pro.jpg" 
              alt="iPhone 15 Pro" 
              className="h-full object-contain"
              onError={(e) => {
                e.currentTarget.src = "https://placehold.co/600x800/1a1a1a/ffffff?text=iPhone+15+Pro"
              }}
            />
          </div>
        </div>
      </section>

      {/* iPhone 15 Section */}
      <section className="bg-white text-black">
        <div className="max-w-7xl mx-auto px-4 py-16 text-center">
          <h2 className="text-6xl font-semibold mb-2">iPhone 15</h2>
          <p className="text-3xl mb-6">New camera. New design. Newphoria.</p>
          <div className="flex justify-center gap-6 mb-12">
            <a href="#" className="text-blue-600 hover:underline flex items-center">
              Learn more <ChevronRight size={16} />
            </a>
            <a href="#" className="text-blue-600 hover:underline flex items-center">
              Buy <ChevronRight size={16} />
            </a>
          </div>
          <div className="relative h-96 flex items-center justify-center">
            <img 
              src="../images/iphone.jpg" 
              alt="iPhone 15" 
              className="h-full object-contain"
              onError={(e) => {
                e.currentTarget.src = "https://placehold.co/600x800/f5f5f7/000000?text=iPhone+15"
              }}
            />
          </div>
        </div>
      </section>

      {/* MacBook Pro Section */}
      <section className="bg-gray-50 text-black">
        <div className="max-w-7xl mx-auto px-4 py-16 text-center">
          <h2 className="text-6xl font-semibold mb-2">MacBook Pro</h2>
          <p className="text-3xl mb-6">Mind-blowing. Head-turning.</p>
          <div className="flex justify-center gap-6 mb-12">
            <a href="#" className="text-blue-600 hover:underline flex items-center">
              Learn more <ChevronRight size={16} />
            </a>
            <a href="#" className="text-blue-600 hover:underline flex items-center">
              Buy <ChevronRight size={16} />
            </a>
          </div>
          <div className="relative h-96 flex items-center justify-center">
            <img 
              src="../images/macbook.jpg" 
              alt="MacBook Pro" 
              className="h-full object-contain"
              onError={(e) => {
                e.currentTarget.src = "https://placehold.co/800x500/1a1a1a/ffffff?text=MacBook+Pro"
              }}
            />
          </div>
        </div>
      </section>

      {/* Apple Watch Section */}
      <section className="bg-black text-white">
        <div className="max-w-7xl mx-auto px-4 py-16 text-center">
          <h2 className="text-6xl font-semibold mb-2">Apple Watch Series 9</h2>
          <p className="text-3xl mb-6">Smarter. Brighter. Mightier.</p>
          <div className="flex justify-center gap-6 mb-12">
            <a href="#" className="text-blue-500 hover:underline flex items-center">
              Learn more <ChevronRight size={16} />
            </a>
            <a href="#" className="text-blue-500 hover:underline flex items-center">
              Buy <ChevronRight size={16} />
            </a>
          </div>
          <div className="relative h-96 flex items-center justify-center">
            <img 
              src="../images/watch.jpg" 
              alt="Apple Watch Series 9" 
              className="h-full object-contain"
              onError={(e) => {
                e.currentTarget.src = "https://placehold.co/400x500/1a1a1a/ffffff?text=Apple+Watch"
              }}
            />
          </div>
        </div>
      </section>

      {/* AirPods Pro Section */}
      <section className="bg-white text-black">
        <div className="max-w-7xl mx-auto px-4 py-16 text-center">
          <h2 className="text-6xl font-semibold mb-2">AirPods Pro</h2>
          <p className="text-3xl mb-6">Adaptive Audio. Now playing.</p>
          <div className="flex justify-center gap-6 mb-12">
            <a href="#" className="text-blue-600 hover:underline flex items-center">
              Learn more <ChevronRight size={16} />
            </a>
            <a href="#" className="text-blue-600 hover:underline flex items-center">
              Buy <ChevronRight size={16} />
            </a>
          </div>
          <div className="relative h-96 flex items-center justify-center">
            <img 
              src="../images/airpods.jpg" 
              alt="AirPods Pro" 
              className="h-full object-contain"
              onError={(e) => {
                e.currentTarget.src = "https://placehold.co/600x600/f5f5f7/000000?text=AirPods+Pro"
              }}
            />
          </div>
        </div>
      </section>

      {/* iPad Pro Section */}
      <section className="bg-gray-50 text-black">
        <div className="max-w-7xl mx-auto px-4 py-16 text-center">
          <h2 className="text-6xl font-semibold mb-2">iPad Pro</h2>
          <p className="text-3xl mb-6">Unbelievably thin. Incredibly powerful.</p>
          <div className="flex justify-center gap-6 mb-12">
            <a href="#" className="text-blue-600 hover:underline flex items-center">
              Learn more <ChevronRight size={16} />
            </a>
            <a href="#" className="text-blue-600 hover:underline flex items-center">
              Buy <ChevronRight size={16} />
            </a>
          </div>
          <div className="relative h-96 flex items-center justify-center">
            <img 
              src="../images/ipad.jpg" 
              alt="iPad Pro" 
              className="h-full object-contain"
              onError={(e) => {
                e.currentTarget.src = "https://placehold.co/700x600/1a1a1a/ffffff?text=iPad+Pro"
              }}
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-100 text-gray-600">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid grid-cols-5 gap-8 mb-8">
            <div>
              <h3 className="font-semibold text-black mb-4">Shop and Learn</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:underline">Store</a></li>
                <li><a href="#" className="hover:underline">Mac</a></li>
                <li><a href="#" className="hover:underline">iPad</a></li>
                <li><a href="#" className="hover:underline">iPhone</a></li>
                <li><a href="#" className="hover:underline">Watch</a></li>
                <li><a href="#" className="hover:underline">AirPods</a></li>
                <li><a href="#" className="hover:underline">TV & Home</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-black mb-4">Services</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:underline">Apple Music</a></li>
                <li><a href="#" className="hover:underline">Apple TV+</a></li>
                <li><a href="#" className="hover:underline">Apple Arcade</a></li>
                <li><a href="#" className="hover:underline">iCloud</a></li>
                <li><a href="#" className="hover:underline">Apple One</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-black mb-4">Apple Store</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:underline">Find a Store</a></li>
                <li><a href="#" className="hover:underline">Genius Bar</a></li>
                <li><a href="#" className="hover:underline">Today at Apple</a></li>
                <li><a href="#" className="hover:underline">Apple Camp</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-black mb-4">For Business</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:underline">Apple and Business</a></li>
                <li><a href="#" className="hover:underline">Shop for Business</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-black mb-4">Apple Values</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:underline">Accessibility</a></li>
                <li><a href="#" className="hover:underline">Education</a></li>
                <li><a href="#" className="hover:underline">Environment</a></li>
                <li><a href="#" className="hover:underline">Privacy</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-300 pt-4 text-xs">
            <p>Copyright © 2024 Apple Inc. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
