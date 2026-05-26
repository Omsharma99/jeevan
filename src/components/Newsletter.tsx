import { Mail } from 'lucide-react';

export default function Newsletter() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-rose-500 to-pink-600 overflow-hidden relative">

      {/* Background Blur */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto relative z-10">

        <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-6 sm:p-10 lg:p-14">

          <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">

            {/* LEFT CONTENT */}
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 flex-1 text-center sm:text-left">

              {/* Icon */}
              <div className="w-20 h-20 rounded-2xl bg-white/20 flex items-center justify-center shrink-0 shadow-lg">
                <Mail className="w-10 h-10 text-white" />
              </div>

              {/* Text */}
              <div>

                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3 leading-tight">
                  Stay Updated with New Matches
                </h2>

                <p className="text-rose-100 text-base sm:text-lg leading-7 max-w-2xl">
                  Subscribe to receive updates on new profiles,
                  premium offers, and matchmaking recommendations.
                </p>

              </div>
            </div>

            {/* RIGHT FORM */}
            <div className="w-full lg:w-auto">

              <div className="flex flex-col sm:flex-row items-center gap-4 w-full">

                {/* Input */}
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="w-full sm:w-[320px] px-6 py-4 rounded-2xl bg-white text-gray-800 placeholder:text-gray-400 outline-none shadow-lg"
                />

                {/* Button */}
                <button className="w-full sm:w-auto px-8 py-4 bg-gray-900 text-white font-semibold rounded-2xl hover:bg-black transition shadow-lg whitespace-nowrap">
                  Subscribe
                </button>

              </div>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
}