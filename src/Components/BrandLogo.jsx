import React from 'react';
import { motion } from 'framer-motion';
import { FaLeaf } from 'react-icons/fa';
import { FiArrowRight } from 'react-icons/fi';

const OrganicBanner = () => {
  // Animation Variants
  const fadeUpVariant = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const slideInLeft = {
    hidden: { opacity: 0, x: -100 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const slideInRight = {
    hidden: { opacity: 0, x: 100 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <div className="w-full bg-[#f4f4f4] font-sans overflow-hidden">
      
      {/* 
        MAIN BANNER SECTION
        Note: The background in the image is a composite of a white brick wall and wooden table.
        In development, you would export that background as a single repeating JPG.
        Here we use a generic light pattern/color to simulate the bright environment.
      */}
      <div 
        className="relative w-full min-h-[500px] lg:min-h-[600px] flex items-center justify-center pt-10 pb-20 px-4"
        style={{
          // Developer Note: Replace this with your actual brick/wood background image URL
          backgroundImage: `url('https://www.transparenttextures.com/patterns/white-wall-3.png')`, 
          backgroundColor: '#fdfdfd'
        }}
      >
        
        {/* Left Side Vegetables (Absolute positioning) */}
        {/* Hidden on small screens to keep text readable */}
        <motion.div 
          variants={slideInLeft}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="hidden lg:block absolute bottom-0 left-0 xl:left-10 w-[400px] z-10"
        >
          {/* Developer Note: Replace src with your transparent PNG of the paper bag/groceries */}
          <img 
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" 
            alt="Organic groceries left" 
            className="w-full h-auto object-cover rounded-t-lg shadow-sm mix-blend-multiply opacity-90"
            style={{ clipPath: 'polygon(0 40%, 100% 0, 100% 100%, 0% 100%)' }} // Fake cutout look for placeholder
          />
        </motion.div>

        {/* Center Content */}
        <motion.div 
          className="relative z-20 text-center max-w-2xl mx-auto"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            visible: { transition: { staggerChildren: 0.2 } }
          }}
        >
          {/* Subheading with React Icon */}
          <motion.h3 
            variants={fadeUpVariant}
            className="text-[18px] md:text-[22px] font-serif font-bold text-[#333333] mb-2 flex items-center justify-center gap-2"
          >
            <FaLeaf className="text-[#6dbf60] text-sm" /> 
            Live Organic
          </motion.h3>

          {/* Main Heading */}
          <motion.h1 
            variants={fadeUpVariant}
            className="text-5xl md:text-7xl font-serif font-bold text-[#6dbf60] mb-6 tracking-wide"
          >
            Live Healthy
          </motion.h1>

          {/* Description */}
          <motion.p 
            variants={fadeUpVariant}
            className="text-[#666666] text-[15px] leading-relaxed mb-8 px-4"
          >
            Summer is going to say goodbye! Visit Organisk to gather all your favorite tropical fruits rightnow <br className="hidden md:block" /> 
            for a surprising discount - 40% Off discount for every tropical!
          </motion.p>

          {/* Button */}
          <motion.button 
            variants={fadeUpVariant}
            className="bg-[#6dbf60] hover:bg-[#5aa84e] text-white px-8 py-3 rounded-[4px] font-medium text-[15px] transition-colors duration-300 flex items-center justify-center gap-2 mx-auto group"
          >
            Explore Products
            <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </motion.div>

        {/* Right Side Vegetables & Badge (Absolute positioning) */}
        <motion.div 
          variants={slideInRight}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="hidden lg:block absolute bottom-0 right-0 xl:right-10 w-[450px] z-10"
        >
          {/* Fake Yellow "100% Organic" Stamp */}
          <div className="absolute -top-16 left-10 text-[#e6f42a] font-serif transform -rotate-12 z-20">
            <span className="text-4xl font-black block leading-none">100%</span>
            <span className="text-2xl font-bold italic">Organic</span>
          </div>

          {/* Developer Note: Replace src with your transparent PNG of the fruit arrangement */}
          <img 
            src="https://images.unsplash.com/photo-1610832958506-aa56368176cf?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" 
            alt="Organic fruits right" 
            className="w-full h-auto object-cover rounded-t-lg shadow-sm mix-blend-multiply opacity-90"
            style={{ clipPath: 'polygon(0 10%, 100% 30%, 100% 100%, 0% 100%)' }} // Fake cutout look for placeholder
          />
        </motion.div>

      </div>

      {/* 
        LOGO BAR SECTION
        Overlaps slightly with the bottom of the banner area as seen in the image.
      */}
      <div className="max-w-[1200px] mx-auto px-4 relative z-30 -mt-10 mb-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-white border border-gray-100 shadow-[0_5px_30px_rgba(0,0,0,0.05)] py-8 px-6 md:px-12 flex flex-wrap justify-center md:justify-between items-center gap-8 md:gap-4"
        >
          {/* 
            Developer Note: These are styled to look like the logos in the image.
            In production, replace these <div>/<span> blocks with actual <img src="logo.svg" /> tags.
          */}
          
          {/* Logo 1 */}
          <div className="text-3xl font-serif font-bold tracking-tighter text-black lowercase">
            chavy
          </div>

          {/* Logo 2 */}
          <div className="text-center flex flex-col items-center justify-center">
            <span className="text-xl font-bold font-sans tracking-tight text-black uppercase leading-none">Power House</span>
            <span className="text-[9px] tracking-[0.2em] font-bold mt-1">- FITNESS -</span>
          </div>

          {/* Logo 3 */}
          <div className="text-2xl font-black font-sans tracking-tight text-black uppercase transform scale-y-110">
            HARDCORE
          </div>

          {/* Logo 4 */}
          <div className="text-center flex flex-col items-center justify-center">
            <span className="text-2xl font-light font-sans tracking-widest text-black uppercase leading-none">FITNESS</span>
            <span className="text-[8px] tracking-[0.1em] text-gray-500 mt-1 uppercase">- Association -</span>
          </div>

          {/* Logo 5 */}
          <div className="text-4xl font-serif italic font-bold text-black" style={{ fontFamily: 'cursive' }}>
            Fishing
          </div>

        </motion.div>
      </div>

    </div>
  );
};

export default OrganicBanner;