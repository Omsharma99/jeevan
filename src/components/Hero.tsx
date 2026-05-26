import { Heart } from 'lucide-react';

export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-rose-50 to-pink-50 overflow-hidden relative">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">

        {/* HERO SECTION */}
        <div className="flex flex-col lg:flex-row items-center gap-12">

          {/* LEFT CONTENT */}
          <div className="flex-1 relative z-10 text-center lg:text-left">

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-2">
              Find Your
            </h1>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-rose-500 leading-tight mb-6">
              Life Partner
            </h2>

            <p className="text-gray-600 text-base sm:text-lg leading-7 sm:leading-8 mb-8 max-w-xl mx-auto lg:mx-0">
              Trusted by thousands of families.
              Start your beautiful journey today.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">

              <button className="w-full sm:w-auto px-8 py-3 bg-rose-500 text-white rounded-xl font-bold hover:bg-rose-600 transition shadow-lg">
                Search Profiles
              </button>

              <button className="w-full sm:w-auto px-8 py-3 border-2 border-rose-500 text-rose-500 rounded-xl font-bold hover:bg-rose-50 transition">
                Register Free
              </button>

            </div>
          </div>

          {/* RIGHT IMAGE SECTION */}
          <div className="flex-1 relative flex justify-center items-center min-h-[320px] sm:min-h-[450px] w-full">

            {/* LEFT HEARTS */}
            <img
              src="/dil.png"
              alt="heart"
              className="absolute top-4 left-2 sm:top-10 sm:left-6 w-8 sm:w-12 opacity-80 animate-pulse"
            />

            <img
              src="/dil.png"
              alt="heart"
              className="absolute top-20 left-0 sm:top-32 sm:left-0 w-6 sm:w-9 opacity-60 animate-pulse"
            />

            <img
              src="/dil.png"
              alt="heart"
              className="absolute top-40 left-6 sm:top-56 sm:left-12 w-5 sm:w-7 opacity-50 animate-pulse"
            />

            <img
              src="/dil.png"
              alt="heart"
              className="absolute bottom-24 left-1 sm:bottom-28 sm:left-2 w-7 sm:w-10 opacity-70 animate-pulse"
            />

            <img
              src="/dil.png"
              alt="heart"
              className="absolute bottom-6 left-10 sm:bottom-10 sm:left-16 w-6 sm:w-8 opacity-60 animate-pulse"
            />

            {/* RIGHT HEARTS */}
            <img
              src="/dil.png"
              alt="heart"
              className="absolute top-8 right-4 sm:top-16 sm:right-10 w-7 sm:w-10 opacity-70 animate-pulse"
            />

            <img
              src="/dil.png"
              alt="heart"
              className="absolute top-32 right-0 sm:top-44 sm:right-0 w-5 sm:w-7 opacity-50 animate-pulse"
            />

            <img
              src="/dil.png"
              alt="heart"
              className="absolute bottom-16 right-4 sm:bottom-20 sm:right-6 w-6 sm:w-9 opacity-60 animate-pulse"
            />

            <img
              src="/dil.png"
              alt="heart"
              className="absolute bottom-32 right-10 sm:bottom-40 sm:right-16 w-4 sm:w-6 opacity-50 animate-pulse"
            />

            {/* COUPLE IMAGE */}
            <img
              src="/couple.png"
              alt="Couple"
              className="w-full max-w-[280px] sm:max-w-md lg:max-w-lg object-contain drop-shadow-2xl relative z-10"
            />
          </div>
        </div>

        {/* FILTER BAR */}
        <div className="mt-12 bg-white rounded-3xl shadow-xl p-5 sm:p-8 border border-rose-100">

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 items-end">

            {/* Looking For */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Looking For
              </label>

              <select className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-rose-500 text-sm">
                <option>Boy</option>
                <option>Girl</option>
              </select>
            </div>

            {/* Age */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Age
              </label>

              <select className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-rose-500 text-sm">
                <option>18 - 35</option>
                <option>20 - 30</option>
                <option>25 - 40</option>
              </select>
            </div>

            {/* Religion */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Religion
              </label>

              <select className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-rose-500 text-sm">
                <option>All</option>
                <option>Hindu</option>
                <option>Muslim</option>
                <option>Christian</option>
              </select>
            </div>

            {/* Caste */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Caste
              </label>

              <select className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-rose-500 text-sm">
                <option>All</option>
                <option>Rajput</option>
                <option>Brahmin</option>
                <option>Yadav</option>
              </select>
            </div>

            {/* Location */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Location
              </label>

              <select className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-rose-500 text-sm">
                <option>All</option>
                <option>Delhi</option>
                <option>Mumbai</option>
                <option>Patna</option>
              </select>
            </div>

            {/* More Filters */}
            <div>
              <button className="w-full flex items-center justify-center gap-2 px-4 py-3 text-rose-500 hover:bg-rose-50 rounded-xl transition font-semibold border border-rose-200">
                <Heart className="w-4 h-4" />
                More Filters
              </button>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}