import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';

import img1 from '../../assets/banners/slide1.png';
import img2 from '../../assets/banners/slide2.png';
import img3 from '../../assets/banners/slide3.png';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const slides = [
  {
    img: img1,
    heading: 'Welcome to TaskHive',
    title: 'Connect with skilled freelancers and get your tasks done effortlessly. From creative gigs to technical fixes — everything you need in one place.',
  },
  {
    img: img2,
    heading: 'Post. Work. Earn.',
    title: 'Turn ideas into action. Post micro-tasks, find the right talent, and earn money by doing what you’re good at — quickly and securely.',
  },
  {
    img: img3,
    heading: 'Smart Micro-Tasking',
    title: 'Experience a streamlined micro-tasking environment. Track progress, manage deadlines, and collaborate efficiently — all in real-time.',
  },
];


const HeroSlider = () => {
  return (
    <div className="w-full relative mt-16">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={30}
        slidesPerView={1}
        loop={true}
        pagination={{ clickable: true }}
        navigation={true}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        className="overflow-hidden"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="relative w-full h-[450px]">
              <img
                src={slide.img}
                alt={`slide-${index + 1}`}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/40 flex flex-col justify-center items-center text-center text-white px-4">
                <h2 className="text-3xl md:text-5xl font-bold mb-4">{slide.heading}</h2>
                <p className="text-lg md:text-xl max-w-2xl">{slide.title}</p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default HeroSlider;
