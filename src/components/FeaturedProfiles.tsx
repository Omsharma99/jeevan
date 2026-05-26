import { Heart, MessageCircle, MapPin, CheckCircle } from 'lucide-react';

interface Profile {
  id: number;
  name: string;
  age: number;
  profession: string;
  education: string;
  location: string;
  image: string;
}

const profiles: Profile[] = [
  {
    id: 1,
    name: 'Arjun Verma',
    age: 28,
    profession: 'Software Engineer',
    education: 'B.Tech, IT',
    location: 'Delhi, India',
    image: '/boyy.png',
  },
  {
    id: 2,
    name: 'Sneha Sharma',
    age: 25,
    profession: 'Chartered Accountant',
    education: 'B.Com, Delhi University',
    location: 'Jaipur, Rajasthan',
    image: '/girll.png',
  },
  {
    id: 3,
    name: 'Rohit Singh',
    age: 30,
    profession: 'Business Analyst',
    education: 'MBA, IIM',
    location: 'Mumbai, Maharashtra',
    image: '/boy.png',
  },
  {
    id: 4,
    name: 'Priya Patel',
    age: 27,
    profession: 'HR Manager',
    education: 'MBA, Symbiosis',
    location: 'Vadodara, Gujarat',
    image: '/girl.png',
  },
];

export default function FeaturedProfiles() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-12">

          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            Featured Profiles
          </h2>

          <div className="flex flex-wrap items-center gap-3">

            <button className="text-rose-500 font-semibold hover:text-rose-600 transition">
              View All
            </button>

            <select className="px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-rose-500">
              <option>Sort By</option>
              <option>Recently Joined</option>
              <option>Most Viewed</option>
            </select>

            <button className="p-2 text-gray-600 hover:text-rose-500 transition border rounded-lg">
              <Heart className="w-5 h-5" />
            </button>

            <button className="p-2 text-gray-600 hover:text-rose-500 transition border rounded-lg">
              <MessageCircle className="w-5 h-5" />
            </button>

          </div>
        </div>

        {/* Profile Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {profiles.map((profile) => (
            <div
              key={profile.id}
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-2xl transition duration-300"
            >

              {/* Image */}
              <div className="relative">
                <img
                  src={profile.image}
                  alt={profile.name}
                  className="w-full h-72 sm:h-80 object-cover"
                />

                {/* Online Badge */}
                <div className="absolute top-3 right-3 bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow-md">
                  <span className="w-2 h-2 bg-white rounded-full"></span>
                  Online
                </div>

                {/* Wishlist */}
                <button className="absolute top-3 left-3 p-2 bg-white rounded-full shadow-md hover:shadow-lg transition">
                  <Heart className="w-5 h-5 text-rose-500" />
                </button>
              </div>

              {/* Content */}
              <div className="p-5">

                {/* Name */}
                <div className="flex items-center gap-2 mb-2 flex-wrap">
                  <h3 className="font-bold text-lg text-gray-900">
                    {profile.name}, {profile.age}
                  </h3>

                  <CheckCircle className="w-4 h-4 text-blue-500" />
                </div>

                {/* Profession */}
                <p className="text-sm text-gray-600 mb-1">
                  {profile.profession}
                </p>

                {/* Education */}
                <p className="text-xs text-gray-500 mb-3">
                  {profile.education}
                </p>

                {/* Location */}
                <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
                  <MapPin className="w-4 h-4 text-rose-500 shrink-0" />

                  <span>{profile.location}</span>
                </div>

                {/* Icons */}
                <div className="flex items-center gap-3 text-xs text-gray-500 mb-5">
                  <Heart className="w-4 h-4 hover:text-rose-500 cursor-pointer transition" />

                  <MessageCircle className="w-4 h-4 hover:text-rose-500 cursor-pointer transition" />

                  <MapPin className="w-4 h-4 hover:text-rose-500 cursor-pointer transition" />
                </div>

                {/* Button */}
                <button className="w-full py-3 border-2 border-rose-500 text-rose-500 rounded-xl font-bold hover:bg-rose-50 transition">
                  View Profile
                </button>

              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}