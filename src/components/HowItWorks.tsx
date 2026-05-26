import {
  User,
  Search,
  MessageSquare,
  Heart,
  ChevronRight,
} from 'lucide-react';

export default function HowItWorks() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-14">

          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            How It Works?
          </h2>

          <p className="text-gray-600 max-w-2xl mx-auto text-sm sm:text-base leading-7">
            Simple steps to find your perfect life partner and start
            your beautiful journey together.
          </p>
        </div>

        {/* Steps */}
        <div className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-4">

          {/* Step 1 */}
          <div className="text-center flex flex-col items-center max-w-[220px]">

            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full border-2 border-rose-200 bg-rose-50 flex items-center justify-center mb-6 shadow-sm">
              <User className="w-9 h-9 sm:w-10 sm:h-10 text-rose-500" />
            </div>

            <h3 className="text-lg sm:text-xl font-semibold text-rose-500 mb-3">
              Create Profile
            </h3>

            <p className="text-gray-600 text-sm leading-7">
              Sign up and add your biodata, preferences and photos.
            </p>
          </div>

          {/* Arrow */}
          <div className="hidden lg:flex items-center justify-center px-2">
            <ChevronRight className="w-6 h-6 text-gray-300" />
          </div>

          {/* Mobile Divider */}
          <div className="lg:hidden w-1 h-10 bg-rose-100 rounded-full"></div>

          {/* Step 2 */}
          <div className="text-center flex flex-col items-center max-w-[220px]">

            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full border-2 border-rose-200 bg-rose-50 flex items-center justify-center mb-6 shadow-sm">
              <Search className="w-9 h-9 sm:w-10 sm:h-10 text-rose-500" />
            </div>

            <h3 className="text-lg sm:text-xl font-semibold text-rose-500 mb-3">
              Search & Connect
            </h3>

            <p className="text-gray-600 text-sm leading-7">
              Browse suitable profiles and send connection requests.
            </p>
          </div>

          {/* Arrow */}
          <div className="hidden lg:flex items-center justify-center px-2">
            <ChevronRight className="w-6 h-6 text-gray-300" />
          </div>

          {/* Mobile Divider */}
          <div className="lg:hidden w-1 h-10 bg-rose-100 rounded-full"></div>

          {/* Step 3 */}
          <div className="text-center flex flex-col items-center max-w-[220px]">

            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full border-2 border-rose-200 bg-rose-50 flex items-center justify-center mb-6 shadow-sm">
              <MessageSquare className="w-9 h-9 sm:w-10 sm:h-10 text-rose-500" />
            </div>

            <h3 className="text-lg sm:text-xl font-semibold text-rose-500 mb-3">
              Interact
            </h3>

            <p className="text-gray-600 text-sm leading-7">
              Chat and understand each other to build trust.
            </p>
          </div>

          {/* Arrow */}
          <div className="hidden lg:flex items-center justify-center px-2">
            <ChevronRight className="w-6 h-6 text-gray-300" />
          </div>

          {/* Mobile Divider */}
          <div className="lg:hidden w-1 h-10 bg-rose-100 rounded-full"></div>

          {/* Step 4 */}
          <div className="text-center flex flex-col items-center max-w-[220px]">

            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full border-2 border-rose-200 bg-rose-50 flex items-center justify-center mb-6 shadow-sm">
              <Heart className="w-9 h-9 sm:w-10 sm:h-10 text-rose-500" />
            </div>

            <h3 className="text-lg sm:text-xl font-semibold text-rose-500 mb-3">
              Find Your Match
            </h3>

            <p className="text-gray-600 text-sm leading-7">
              Meet your perfect partner and begin a beautiful future.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}