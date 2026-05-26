import {
  ChevronLeft,
  ChevronRight,
  Quote,
} from 'lucide-react';

interface Testimonial {
  id: number;
  name: string;
  couple: string;
  city: string;
  text: string;
  image: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Riya & Karan',
    couple: 'Married on 12 Feb 2023',
    city: 'Delhi',
    text: 'Happy Jeevan helped us find the perfect life partner. The experience was smooth, secure and truly memorable.',
    image: '/couple1.png',
  },
  {
    id: 2,
    name: 'Anjali & Nikhil',
    couple: 'Married on 5 Jan 2023',
    city: 'Bangalore',
    text: 'We connected through Happy Jeevan and instantly felt comfortable. Thank you for making our journey special.',
    image: '/couple2.png',
  },
  {
    id: 3,
    name: 'Pooja & Amit',
    couple: 'Married on 19 Mar 2023',
    city: 'Pune',
    text: 'Genuine profiles, excellent support and a trustworthy platform. Highly recommended for serious matchmaking.',
    image: '/couple3.png',
  },
];

export default function Testimonials() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-rose-50 to-pink-50 overflow-hidden">

      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-14">

          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            What People Say
          </h2>

          <p className="text-gray-600 max-w-2xl mx-auto text-base sm:text-lg leading-7">
            Thousands of happy couples found their perfect life
            partner through Happy Jeevan Matrimony.
          </p>
        </div>

        {/* Cards */}
        <div className="relative">

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm hover:shadow-2xl transition duration-300 border border-rose-100"
              >

                {/* Quote */}
                <div className="w-14 h-14 rounded-2xl bg-rose-100 flex items-center justify-center mb-6">

                  <Quote className="w-7 h-7 text-rose-500" />

                </div>

                {/* Text */}
                <p className="text-gray-600 leading-8 text-sm sm:text-base mb-8 min-h-[120px]">
                  {testimonial.text}
                </p>

                {/* User */}
                <div className="flex items-center gap-4">

                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-14 h-14 rounded-full object-cover border-2 border-rose-200"
                  />

                  <div>

                    <h3 className="font-bold text-gray-900 text-base">
                      {testimonial.name}
                    </h3>

                    <p className="text-sm text-gray-500">
                      {testimonial.couple}
                    </p>

                    <p className="text-sm text-rose-500 font-medium">
                      {testimonial.city}
                    </p>

                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Arrows */}
          <button className="hidden xl:flex absolute -left-5 top-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg items-center justify-center hover:shadow-2xl transition border border-rose-100">

            <ChevronLeft className="w-5 h-5 text-rose-500" />

          </button>

          <button className="hidden xl:flex absolute -right-5 top-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg items-center justify-center hover:shadow-2xl transition border border-rose-100">

            <ChevronRight className="w-5 h-5 text-rose-500" />

          </button>

        </div>

        {/* Mobile Dots */}
        <div className="flex items-center justify-center gap-3 mt-10 xl:hidden">

          <div className="w-3 h-3 rounded-full bg-rose-500"></div>

          <div className="w-3 h-3 rounded-full bg-rose-200"></div>

          <div className="w-3 h-3 rounded-full bg-rose-200"></div>

        </div>

      </div>
    </section>
  );
}