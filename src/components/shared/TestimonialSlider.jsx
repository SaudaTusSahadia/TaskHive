import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { Pagination, Autoplay } from 'swiper/modules';
import { LuQuote, LuStar } from 'react-icons/lu';

const testimonials = [
  {
    name: "Alice Johnson",
    photo: "https://randomuser.me/api/portraits/women/44.jpg",
    quote: "TaskHive helped me hire fast. The process is seamless and secure!",
  },
  {
    name: "Michael Smith",
    photo: "https://randomuser.me/api/portraits/men/32.jpg",
    quote: "I completed my first task within hours. Smooth and rewarding!",
  },
  {
    name: "Priya Patel",
    photo: "https://randomuser.me/api/portraits/women/65.jpg",
    quote: "Great support, beautiful dashboard. Everything just works!",
  },
  {
    name: "David Kim",
    photo: "https://randomuser.me/api/portraits/men/76.jpg",
    quote: "Love the community and consistent task flow. A developer's dream!",
  }
];

const TestimonialSlider = () => {
  return (
    <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8 ">
      <h2 className="text-3xl font-bold text-center mb-10 text-blue-600">What Our Users Say</h2>
      <Swiper
        modules={[Pagination, Autoplay]}
        spaceBetween={30}
        slidesPerView={1}
        pagination={{ clickable: true }}
        autoplay={{ delay: 3500, disableOnInteraction: false }}
        loop
      >
        {testimonials.map((t, idx) => (
          <SwiperSlide key={idx}>
            <div className="bg-base-200 p-8 rounded-xl shadow-3xl border-l-5 border-blue-700 transition-all hover:shadow-2xl duration-300">
              <div className="flex flex-col items-center text-center space-y-4">
                <img
                  src={t.photo}
                  alt={t.name}
                  className="w-20 h-20 rounded-full border-4 border-blue-200 shadow-sm object-cover"
                />
                <LuQuote className="text-3xl text-blue-400" />
                <p className="text-gray-500 text-lg font-medium italic max-w-2xl">
                  "{t.quote}"
                </p>
                <div className="flex items-center gap-1 text-yellow-400 text-lg">
                  {[...Array(5)].map((_, i) => <LuStar key={i} />)}
                </div>
                <span className="text-lg font-semibold text-blue-600">{t.name}</span>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default TestimonialSlider;
