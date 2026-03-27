import React from 'react';
// Swiper React components and modules
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay, EffectFade } from 'swiper/modules';
// Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';
// Framer Motion
import { motion } from 'framer-motion';
// React Icons (Adding navigational arrows for accessibility/extra development touch)
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

// Slide Data (Created an array to demonstrate the slider functionality)
const slidesData = [
  {
    id: 1,
    title1: "Healthy Food",
    title2: "& Organic Market",
    subtitle: "All natural products",
    buttonText: "Shop Now",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=2070&auto=format&fit=crop", // Salad plate image
  },
  {
    id: 2,
    title1: "Fresh Veggies",
    title2: "Direct from Farm",
    subtitle: "100% Organic certified",
    buttonText: "Explore More",
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=2053&auto=format&fit=crop", // Alternative healthy food image
  }
];

// Animation Variants
const textVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const imageVariants = {
  hidden: { opacity: 0, scale: 1.1 },
  visible: { opacity: 1, scale: 1, transition: { duration: 1.2, ease: "easeOut" } }
};

const shapeVariants = {
  hidden: { opacity: 0, scale: 0 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.8, delay: 0.2, ease: "backOut" } }
};

const Banner = () => {
  return (
    <div className="relative w-full h-[500px] md:h-[600px] lg:h-[700px] bg-[#F5F4EF] overflow-hidden group">
      
      {/* 
        Custom Styles for Swiper Pagination to match the image exactly 
        (White dot active, dark gray inactive)
      */}
      <style>{`
        .swiper-pagination-bullet {
          background-color: #555 !important;
          opacity: 0.5;
          width: 8px;
          height: 8px;
        }
        .swiper-pagination-bullet-active {
          background-color: #fff !important;
          opacity: 1;
        }
        .swiper-button-prev, .swiper-button-next {
          display: none; /* Hide default swiper arrows */
        }
      `}</style>

      <Swiper
        modules={[Pagination,  EffectFade]}
        effect="fade"
        speed={3000}
        autoplay={{ delay: 5000, disableOnInteraction: true }}
        pagination={{ clickable: true }}
        loop={true}
        className="w-full h-full"
      >
        {slidesData.map((slide, index) => (
          <SwiperSlide key={slide.id} className="relative w-full h-full">
            {({ isActive }) => (
              <div className="w-full h-full flex items-center justify-center relative">
                
                {/* --- BACKGROUND ELEMENTS --- */}
                
                {/* 1. Left Green Circle Background */}
                <motion.div 
                  variants={shapeVariants}
                  initial="hidden"
                  animate={isActive ? "visible" : "hidden"}
                  className="absolute -left-[40%] md:-left-[20%] lg:-left-[10%] -bottom-[20%] w-[300px] md:w-[500px] lg:w-[700px] h-[300px] md:h-[500px] lg:h-[700px] bg-[#C5D78B] rounded-full z-0"
                >
                  {/* Decorative Hand-drawn Veggies (Broccoli & Carrot) placed exactly like the image */}
                  <div className="absolute bottom-[25%] right-[20%] text-white opacity-90 w-[80px] md:w-[120px]">
                    <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      {/* Broccoli Path */}
                      <path d="M45,85 C45,75 40,60 40,60 C30,60 25,50 30,40 C35,30 45,35 45,35 C45,20 60,15 70,25 C75,30 75,40 70,45 C80,45 85,55 80,65 C75,70 65,70 65,70 C65,70 60,85 55,85 Z" />
                      {/* Carrot Path */}
                      <path d="M15,90 L25,75 C25,75 30,70 25,65 C20,60 15,65 15,65 L10,75 Z" />
                      <path d="M25,65 C30,60 25,50 20,55" />
                    </svg>
                  </div>
                </motion.div>

                {/* 2. Right Salad Plate Image */}
                <motion.div
                  variants={imageVariants}
                  initial="hidden"
                  animate={isActive ? "visible" : "hidden"}
                  className="absolute -right-[20%] md:-right-[10%] top-1/2 -translate-y-1/2 w-[80%] md:w-[60%] lg:w-[55%] h-[120%] z-0"
                >
                  <img 
                    src={slide.image} 
                    alt="Salad Plate" 
                    className="w-full h-full object-contain md:object-cover rounded-full shadow-2xl"
                    style={{ clipPath: 'circle(50% at 50% 50%)' }} // Ensures circular plate look if image is square
                  />
                </motion.div>

                {/* --- FOREGROUND CONTENT --- */}
                <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 md:px-12 lg:px-24 h-full flex items-center">
                  
                  {/* Text Container */}
                  <motion.div 
                    variants={textVariants}
                    initial="hidden"
                    animate={isActive ? "visible" : "hidden"}
                    className="max-w-[300px] md:max-w-[500px] lg:max-w-[600px] bg-white/30 md:bg-transparent p-6 md:p-0 rounded-xl backdrop-blur-sm md:backdrop-blur-none"
                  >
                    <h1 className="font-serif text-4xl md:text-6xl lg:text-[72px] font-bold text-[#1C1C1C] leading-[1.1] mb-4">
                      {slide.title1} <br />
                      {slide.title2}
                    </h1>
                    
                    <p className="font-sans text-sm md:text-base font-bold text-[#1C1C1C] tracking-wide mb-8">
                      {slide.subtitle}
                    </p>
                    
                    <button className="bg-[#5FB157] hover:bg-[#4a9042] transition-colors duration-300 text-white font-semibold text-sm md:text-base py-3 px-8 rounded-md shadow-lg shadow-green-900/20">
                      {slide.buttonText}
                    </button>
                  </motion.div>
                </div>

              </div>
            )}
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Optional: React Icons Navigation Arrows (Appear on hover for better UX) */}
      <div className="absolute top-1/2 left-4 -translate-y-1/2 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 hidden md:block">
        <button className="bg-white p-3 rounded-full text-gray-800 shadow-md hover:text-[#5FB157]"><FaChevronLeft /></button>
      </div>
      <div className="absolute top-1/2 right-4 -translate-y-1/2 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 hidden md:block">
        <button className="bg-white p-3 rounded-full text-gray-800 shadow-md hover:text-[#5FB157]"><FaChevronRight /></button>
      </div>

    </div>
  );
};

export default Banner;