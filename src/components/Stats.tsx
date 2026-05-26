import {
  Users,
  Image,
  Heart,
  Phone,
} from 'lucide-react';

export default function Stats() {
  const stats = [
    {
      icon: Users,
      number: '2L+',
      label: 'Happy Members',
    },
    {
      icon: Image,
      number: '50K+',
      label: 'Success Stories',
    },
    {
      icon: Heart,
      number: '100%',
      label: 'Verified Profiles',
    },
    {
      icon: Phone,
      number: '24/7',
      label: 'Customer Support',
    },
  ];

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-14">

          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Trusted by Thousands
          </h2>

          <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto leading-7">
            India's leading matrimony platform helping people
            find genuine and meaningful relationships.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {stats.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <div
                key={index}
                className="bg-gradient-to-b from-rose-50 to-white border border-rose-100 rounded-3xl p-8 text-center hover:shadow-2xl hover:-translate-y-2 transition duration-300"
              >

                {/* Icon */}
                <div className="w-20 h-20 mx-auto rounded-2xl bg-rose-100 flex items-center justify-center mb-6 shadow-sm">

                  <Icon className="w-10 h-10 text-rose-500" />

                </div>

                {/* Number */}
                <h3 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-3">
                  {stat.number}
                </h3>

                {/* Label */}
                <p className="text-gray-600 text-base font-medium">
                  {stat.label}
                </p>

              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}