import {
  Heart,
  Search,
  Zap,
  Bell,
  User,
  Menu,
} from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex items-center justify-between py-4 gap-4">

          {/* LEFT SECTION */}
          <div className="flex items-center gap-3 shrink-0">

            {/* Mobile Menu */}
            <button className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition">
              <Menu className="w-6 h-6 text-gray-700" />
            </button>

            {/* Logo */}
            <div className="flex items-center gap-3">

              <div className="w-11 h-11 bg-rose-500 rounded-full flex items-center justify-center shadow-md">
                <Heart className="w-6 h-6 text-white fill-white" />
              </div>

              <div className="leading-tight">
                <div className="font-bold text-rose-600 text-xl">
                  Happy Jeevan
                </div>

                <div className="text-xs text-gray-500">
                  Matrimony
                </div>
              </div>

            </div>
          </div>

          {/* SEARCH BAR */}
          <div className="hidden md:flex flex-1 max-w-2xl">

            <div className="w-full flex items-center bg-rose-50 border border-rose-100 rounded-xl overflow-hidden">

              <input
                type="text"
                placeholder="Search by name, location, education, profession..."
                className="flex-1 px-5 py-3 bg-transparent outline-none text-sm text-gray-700 placeholder:text-gray-400"
              />

              <button className="px-5 py-3 bg-rose-500 text-white hover:bg-rose-600 transition">
                <Search className="w-5 h-5" />
              </button>

            </div>
          </div>

          {/* RIGHT ACTIONS */}
          <div className="flex items-center gap-2 sm:gap-4">

            {/* Premium Button */}
            <button className="hidden lg:flex items-center gap-2 px-5 py-2.5 border-2 border-rose-500 text-rose-500 rounded-xl font-semibold hover:bg-rose-50 transition">
              <Zap className="w-4 h-4" />
              Upgrade Premium
            </button>

            {/* Search Icon Mobile */}
            <button className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition">
              <Search className="w-5 h-5 text-gray-700" />
            </button>

            {/* Notification */}
            <button className="relative p-2 rounded-lg hover:bg-gray-100 transition">
              <Bell className="w-5 h-5 text-gray-700 hover:text-rose-500 transition" />

              <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full"></span>
            </button>

            {/* User Profile */}
            <button className="flex items-center gap-3 hover:bg-gray-50 rounded-xl px-2 py-1 transition">

              <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-rose-500 rounded-full flex items-center justify-center shadow-md">
                <User className="w-5 h-5 text-white" />
              </div>

              <div className="hidden sm:block text-left leading-tight">
                <div className="font-semibold text-gray-800 text-sm">
                  Hi, Rahul
                </div>

                <div className="text-xs text-gray-500">
                  Profile
                </div>
              </div>

            </button>

          </div>
        </div>

        {/* MOBILE SEARCH */}
        <div className="md:hidden pb-4">

          <div className="flex items-center bg-rose-50 border border-rose-100 rounded-xl overflow-hidden">

            <input
              type="text"
              placeholder="Search profiles..."
              className="flex-1 px-4 py-3 bg-transparent outline-none text-sm"
            />

            <button className="px-4 py-3 bg-rose-500 text-white">
              <Search className="w-5 h-5" />
            </button>

          </div>
        </div>

      </div>
    </header>
  );
}