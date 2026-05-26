import {
  Shield,
  Lock,
  CheckCircle,
  Headphones,
} from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: Shield,
      title: '100% Verified Profiles',
      description:
        'Every profile is manually verified to ensure authenticity and trust.',
    },
    {
      icon: Lock,
      title: 'Privacy Protected',
      description:
        'Your personal information and data remain completely safe with us.',
    },
    {
      icon: CheckCircle,
      title: 'Secure & Trusted',
      description:
        'Advanced security systems protect your account and conversations.',
    },
    {
      icon: Headphones,
      title: '24/7 Support',
      description:
        'Our dedicated support team is always available to help you anytime.',
    },
  ];

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-rose-50 to-white">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Why Choose Us?
          </h2>

          <p className="text-gray-600 max-w-2xl mx-auto text-base sm:text-lg">
            Trusted by thousands of families for secure, genuine,
            and meaningful matrimonial connections.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div
                key={index}
                className="bg-white rounded-3xl p-8 border border-rose-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition duration-300 text-center"
              >

                {/* Icon */}
                <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-rose-100 flex items-center justify-center">
                  <Icon className="w-10 h-10 text-rose-500" />
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 text-sm leading-7">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}