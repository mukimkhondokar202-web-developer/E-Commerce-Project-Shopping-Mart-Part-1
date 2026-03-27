import React from 'react';
import { motion } from 'framer-motion';
// Adding a small arrow icon for the "Shop now" links as a nice development touch
import { FiArrowRight } from 'react-icons/fi';

const AdsFood = () => {
  // Animation variants for smooth scroll entrance
  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section className="w-full bg-white py-12 md:py-16">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* CSS Grid for Responsive Layout: 1 column mobile, 2 columns desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          
          {/* --- BANNER 1 (Left) --- */}
          <motion.div
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            // We use a realistic placeholder background image similar to your layout
            className="relative w-full min-h-[280px] lg:min-h-[320px] bg-[#f8f8f8] overflow-hidden group rounded-sm"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=2053&auto=format&fit=crop')`, // Fresh food background
              backgroundSize: 'cover',
              backgroundPosition: 'right center',
            }}
          >
            {/* White overlay fade to ensure text readability against any image */}
            <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent w-[80%]"></div>

            {/* Content Container */}
            <div className="relative z-10 h-full flex flex-col justify-center px-8 lg:px-12 py-8 w-full sm:w-[70%]">
              <h4 className="font-serif text-lg md:text-xl font-bold text-[#111] mb-1">
                Tasty Healthy
              </h4>
              
              <h2 className="font-serif text-4xl md:text-[42px] font-bold text-[#FF5A3C] leading-none mb-3">
                Organic Food
              </h2>
              
              <div className="inline-block self-start">
                <span className="bg-[#5FB157] text-white text-[11px] font-bold px-3 py-1 rounded-sm uppercase tracking-wider shadow-sm">
                  SALE UP TO -15%
                </span>
              </div>
              
              <a 
                href="#" 
                className="mt-6 inline-flex items-center gap-1 text-[14px] font-bold text-black underline underline-offset-[5px] decoration-2 hover:text-[#5FB157] hover:decoration-[#5FB157] transition-colors w-fit"
              >
                Shop now! <FiArrowRight className="text-lg opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
              </a>
            </div>
          </motion.div>


          {/* --- BANNER 2 (Right) --- */}
          <motion.div
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: 0.2 }} // Slight delay so the second banner comes in just after the first
            className="relative w-full min-h-[280px] lg:min-h-[320px] bg-[#f8f8f8] overflow-hidden group rounded-sm"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1599490659213-e2b9527bd087?q=80&w=2070&auto=format&fit=crop')`, // Product/snacks background
              backgroundSize: 'cover',
              backgroundPosition: 'right center',
            }}
          >
            {/* 
              The Exact Green Gradient from your image.
              It covers the left side heavily and fades completely transparent towards the middle/right.
            */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#5DB458] via-[#5DB458]/90 to-transparent w-[85%] sm:w-[75%]"></div>

            {/* Content Container */}
            <div className="relative z-10 h-full flex flex-col justify-center px-8 lg:px-12 py-8 w-full sm:w-[80%]">
              
              {/* 
                The Orange Ribbon Flag using CSS clip-path.
                This creates the exact shape with the triangle cut out of the right side.
              */}
              <div 
                className="bg-[#FF5A3C] text-white font-bold text-[18px] md:text-[22px] px-3 py-1 w-fit flex items-baseline gap-1 shadow-md"
                style={{ clipPath: 'polygon(0 0, 100% 0, 85% 50%, 100% 100%, 0 100%)', paddingRight: '24px' }}
              >
                20<span className="text-[10px] uppercase leading-none relative -top-1.5">% <br/>off</span>
              </div>
              
              <h2 className="font-serif text-[32px] md:text-[40px] font-bold text-white leading-[1.1] mt-3 mb-6 drop-shadow-sm">
                Breakfast <br />
                & Lunch
              </h2>
              
              <a 
                href="#" 
                className="inline-flex items-center gap-1 text-[14px] font-bold text-black underline underline-offset-[5px] decoration-2 hover:text-white hover:decoration-white transition-colors w-fit"
              >
                Shop now! <FiArrowRight className="text-lg opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
              </a>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default AdsFood;