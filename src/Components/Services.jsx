import React from 'react';
import { motion } from 'framer-motion';
// Importing specific outline icons that perfectly match the image
import { IoRocketOutline, IoCardOutline, IoChatbubblesOutline } from 'react-icons/io5';
import { TbHistory } from 'react-icons/tb';

// Data array for clean, map-able code (Best Practice)
const servicesData = [
  {
    id: 1,
    icon: <IoRocketOutline />,
    title: "FREE DELIVERY",
    // Fixed the typo "oders" from the original image to "orders" for professional development
    subtitle: "For all orders over $100" 
  },
  {
    id: 2,
    icon: <TbHistory />,
    title: "90 DAYS RETURN",
    subtitle: "If goods have problems"
  },
  {
    id: 3,
    icon: <IoCardOutline />,
    title: "SECURE PAYMENT",
    subtitle: "100% secure payment"
  },
  {
    id: 4,
    icon: <IoChatbubblesOutline />,
    title: "24/7 SUPPORT",
    subtitle: "Dedicated support"
  }
];

// Framer Motion Animation Variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2, // Delays each item's animation slightly after the previous one
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" }
  },
};

const Services = () => {
  return (
    // Main wrapper with white background, vertical padding, and a subtle bottom border
    <section className="w-full bg-white py-12 md:py-16 border-b border-gray-200">
      
      {/* 
        motion.div used with 'whileInView' so the animation triggers 
        only when the user scrolls down to this part of the page 
      */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }} // Triggers once when 30% of the component is visible
        className="max-w-[1400px] mx-auto px-6 md:px-12"
      >
        
        {/* Responsive Grid: 1 col (mobile), 2 cols (tablet), 4 cols (desktop) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
          
          {servicesData.map((service) => (
            <motion.div 
              key={service.id}
              variants={itemVariants}
              // Added a group class for a subtle hover effect on the whole card
              className="flex items-center gap-4 group cursor-pointer" 
            >
              
              {/* Icon Container */}
              <div className="text-[40px] text-[#5FB157] transition-transform duration-300 group-hover:-translate-y-1">
                {service.icon}
              </div>

              {/* Text Container */}
              <div className="flex flex-col space-y-0.5">
                <h3 className="text-[15px] font-black text-gray-900 uppercase tracking-tight">
                  {service.title}
                </h3>
                <p className="text-[14px] text-gray-500 font-medium">
                  {service.subtitle}
                </p>
              </div>

            </motion.div>
          ))}
          
        </div>
      </motion.div>
    </section>
  );
};

export default Services;