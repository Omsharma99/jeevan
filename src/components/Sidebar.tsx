import { Home, Search, Heart, Bell, MessageSquare, Eye, Zap, Settings, Plus } from 'lucide-react';

export default function Sidebar() {
  return (
    <aside className="w-56 bg-rose-50 border-r border-gray-200 p-6 min-h-screen sticky top-0">
      <nav className="space-y-4">
        <div className="flex items-center gap-3 px-4 py-2 text-gray-700 hover:text-rose-600 cursor-pointer transition">
          <Home className="w-5 h-5" />
          <span>Home</span>
        </div>

        <div className="flex items-center gap-3 px-4 py-2 text-gray-700 hover:text-rose-600 cursor-pointer transition">
          <Search className="w-5 h-5" />
          <span>Search Profiles</span>
        </div>

        <div className="flex items-center gap-3 px-4 py-2 text-gray-700 hover:text-rose-600 cursor-pointer transition">
          <Heart className="w-5 h-5" />
          <span>Shortlisted</span>
        </div>

        <div className="flex items-center gap-3 px-4 py-2 text-gray-700 hover:text-rose-600 cursor-pointer transition relative">
          <Bell className="w-5 h-5" />
          <span>Interested In Me</span>
          <span className="absolute right-2 bg-rose-500 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">2</span>
        </div>

        <div className="flex items-center gap-3 px-4 py-2 text-gray-700 hover:text-rose-600 cursor-pointer transition relative">
          <MessageSquare className="w-5 h-5" />
          <span>Messages</span>
          <span className="absolute right-2 bg-rose-500 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">3</span>
        </div>

        <div className="flex items-center gap-3 px-4 py-2 text-gray-700 hover:text-rose-600 cursor-pointer transition">
          <Eye className="w-5 h-5" />
          <span>Who Viewed Me</span>
        </div>

        <div className="flex items-center gap-3 px-4 py-2 text-gray-700 hover:text-rose-600 cursor-pointer transition">
          <Zap className="w-5 h-5" />
          <span>My Matches</span>
        </div>

        <div className="flex items-center gap-3 px-4 py-2 text-gray-700 hover:text-rose-600 cursor-pointer transition">
          <Settings className="w-5 h-5" />
          <span>Events</span>
        </div>

        <div className="flex items-center gap-3 px-4 py-2 text-gray-700 hover:text-rose-600 cursor-pointer transition">
          <Heart className="w-5 h-5" />
          <span>Success Stories</span>
        </div>

        <div className="flex items-center gap-3 px-4 py-2 text-gray-700 hover:text-rose-600 cursor-pointer transition">
          <MessageSquare className="w-5 h-5" />
          <span>Blog</span>
        </div>
      </nav>

      <div className="mt-8 pt-8 border-t border-gray-200">
        <div className="flex items-center gap-2 text-rose-600 px-4 py-2 hover:text-rose-700 cursor-pointer transition">
          <Settings className="w-5 h-5" />
          <span className="font-semibold">Manage Profile</span>
        </div>

        <div className="mt-4 space-y-2">
          <div className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:text-rose-600 cursor-pointer transition text-sm">
            <span>Edit Profile</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:text-rose-600 cursor-pointer transition text-sm">
            <span>Upload Photos</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:text-rose-600 cursor-pointer transition text-sm">
            <span>Basic Details</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:text-rose-600 cursor-pointer transition text-sm">
            <span>Preferences</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:text-rose-600 cursor-pointer transition text-sm">
            <span>Partner Preference</span>
          </div>
        </div>
      </div>

      <button className="w-full mt-8 flex items-center justify-center gap-2 px-4 py-3 border-2 border-rose-500 text-rose-500 rounded-lg font-semibold hover:bg-rose-50 transition">
        <Plus className="w-4 h-4" />
        Add Biodata
      </button>

      <div className="mt-8 pt-8 border-t border-gray-200">
        <div className="flex items-center gap-2 px-4 py-3 bg-gradient-to-r from-rose-500 to-rose-600 rounded-lg text-white cursor-pointer hover:shadow-lg transition">
          <Heart className="w-5 h-5" />
          <div>
            <div className="font-bold">Go Premium</div>
            <div className="text-xs text-rose-100">Get more visibility</div>
          </div>
        </div>

        <div className="mt-4 text-sm text-gray-600 space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-rose-500">✓</span>
            <span>Connect multiple matches</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-rose-500">✓</span>
            <span>See who viewed your profile</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-rose-500">✓</span>
            <span>Featured profile</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-rose-500">✓</span>
            <span>Priority customer support</span>
          </div>
        </div>

        <button className="w-full mt-4 px-4 py-3 bg-rose-500 text-white rounded-lg font-semibold hover:bg-rose-600 transition">
          Upgrade Now
        </button>
      </div>
    </aside>
  );
}
