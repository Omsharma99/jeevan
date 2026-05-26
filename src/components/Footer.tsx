import {
  Heart,
  Facebook,
  Linkedin,
  Instagram,
  Youtube,
} from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">

        {/* Top Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-10 mb-14">

          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">

              <div className="w-12 h-12 bg-rose-500 rounded-full flex items-center justify-center shadow-lg">
                <Heart className="w-6 h-6 text-white fill-white" />
              </div>

              <div>
                <h2 className="font-bold text-2xl text-white">
                  Happy Jeevan
                </h2>

                <p className="text-sm text-gray-400">
                  Matrimony
                </p>
              </div>
            </div>

            <p className="text-sm text-gray-400 leading-7 max-w-sm">
              India's trusted matrimony platform helping lakhs of
              people find their perfect life partner and build
              meaningful relationships.
            </p>

            {/* Social Icons */}
            <div className="flex gap-4 mt-6">

              <button className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-rose-500 transition">
                <Facebook className="w-5 h-5" />
              </button>

              <button className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-rose-500 transition">
                <Linkedin className="w-5 h-5" />
              </button>

              <button className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-rose-500 transition">
                <Instagram className="w-5 h-5" />
              </button>

              <button className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-rose-500 transition">
                <Youtube className="w-5 h-5" />
              </button>

            </div>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-bold text-white mb-5 text-lg">
              Company
            </h3>

            <ul className="space-y-3 text-sm">
              <li>
                <a href="#" className="hover:text-rose-500 transition">
                  About Us
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-rose-500 transition">
                  Careers
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-rose-500 transition">
                  Press & Media
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-rose-500 transition">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Help */}
          <div>
            <h3 className="font-bold text-white mb-5 text-lg">
              Help
            </h3>

            <ul className="space-y-3 text-sm">
              <li>
                <a href="#" className="hover:text-rose-500 transition">
                  How It Works
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-rose-500 transition">
                  FAQs
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-rose-500 transition">
                  Safety Tips
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-rose-500 transition">
                  Sitemap
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-bold text-white mb-5 text-lg">
              Legal
            </h3>

            <ul className="space-y-3 text-sm">
              <li>
                <a href="#" className="hover:text-rose-500 transition">
                  Terms & Conditions
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-rose-500 transition">
                  Privacy Policy
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-rose-500 transition">
                  Refund Policy
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-rose-500 transition">
                  Cookie Policy
                </a>
              </li>
            </ul>
          </div>

          {/* App Download */}
          <div>
            <h3 className="font-bold text-white mb-5 text-lg">
              Download App
            </h3>

            <p className="text-sm text-gray-400 mb-5 leading-6">
              Get the Happy Jeevan app for better matchmaking experience.
            </p>

            <div className="space-y-3">

              <button className="w-full px-4 py-3 bg-gray-800 rounded-xl text-sm font-semibold hover:bg-gray-700 transition flex items-center justify-center gap-2">
                📱 Google Play
              </button>

              <button className="w-full px-4 py-3 bg-gray-800 rounded-xl text-sm font-semibold hover:bg-gray-700 transition flex items-center justify-center gap-2">
                🍎 App Store
              </button>

            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">

          <p className="text-center md:text-left">
            © 2024 Happy Jeevan Matrimony. All rights reserved.
          </p>

          <p className="flex items-center gap-2">
            Made with
            <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
            in India
          </p>

        </div>
      </div>
    </footer>
  );
}