import React from 'react';
import { motion } from 'framer-motion';
// Importing filled and regular (empty) stars to match the 4.5/5 star rating look
import { FaStar, FaRegStar } from 'react-icons/fa';

// --- Data Structure ---
// Keeping the exact text from the image for "same to same" accuracy
const dealsData = [
  {
    id: 1,
    image: "https://freepngimg.com/thumb/apple/2-2-apple-png-file-thumb.png", // Transparent fruit image placeholder
    rating: 4, 
    category: "Food & Grocery",
    title: "Croissant", 
    description: "Ut ratione qui sunt officiis quo cum ut. Quas aliquam cum ipsam facere quaerat. Et...",
    oldPrice: "$158.77",
    newPrice: "$150.00"
  },
  {
    id: 2,
    image: "https://freepngimg.com/thumb/meat/35472-3-meat-transparent-thumb.png", // Transparent meat pack placeholder
    rating: 4,
    category: "Food & Grocery",
    title: "Clabatta",
    description: "Ut ratione qui sunt officiis quo cum ut. Quas aliquam cum ipsam facere quaerat. Et...",
    oldPrice: "$167.55",
    newPrice: "$100.00"
  }
];

// --- Framer Motion Animations ---
const headerVariants = {
  hidden: { opacity: 0, y: -20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const cardContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 } // Staggers the appearance of the two cards
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

// Helper function to render stars based on rating number
const renderStars = (rating) => {
  return (
    <div className="flex items-center text-[#FF9E10] text-[13px] gap-[2px] mb-2">
      {[...Array(5)].map((_, index) => (
        index < rating ? <FaStar key={index} /> : <FaRegStar key={index} className="text-gray-300" />
      ))}
    </div>
  );
};

const Deals = () => {
  return (
    <section className="w-full bg-white py-16 md:py-24">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* --- Header Section --- */}
        <motion.div 
          variants={headerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.8 }}
          className="text-center flex flex-col items-center mb-12"
        >
          <h2 className="text-3xl md:text-[34px] font-serif font-bold text-[#111111] tracking-tight">
            Deals Of The Day
          </h2>
          <p className="mt-2 text-[14px] text-gray-500 font-medium">
            Visit our shop to see amazing products
          </p>
          {/* Exact green separator line */}
          <div className="w-[45px] h-[2px] bg-[#5FB157] mt-5 rounded-full"></div>
        </motion.div>


        {/* --- Deals Grid Section --- */}
        <motion.div 
          variants={cardContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          // 1 column on mobile, 2 columns on desktop
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          {dealsData.map((deal) => (
            <motion.div 
              key={deal.id}
              variants={cardVariants}
              // The exact green bordered box layout
              className="border-2 border-[#5FB157] bg-white flex flex-col sm:flex-row items-center p-6 md:p-8 gap-6 md:gap-8 group hover:shadow-[0_10px_30px_rgba(95,177,87,0.15)] transition-all duration-300"
            >
              
              {/* Left Side: Product Image */}
              <div className="w-full sm:w-[45%] flex justify-center items-center h-[200px] sm:h-[250px] relative">
                {/* Development touch: Image scales up slightly on hover */}
                <img 
                  src={deal.image} 
                  alt={deal.title} 
                  className="max-w-full max-h-full object-contain group-hover:scale-110 transition-transform duration-500 ease-out drop-shadow-md"
                />
              </div>

              {/* Right Side: Product Details */}
              <div className="w-full sm:w-[55%] flex flex-col">
                
                {renderStars(deal.rating)}
                
                <span className="text-[13px] text-gray-500 mb-1.5">
                  {deal.category}
                </span>
                
                <h3 className="text-[20px] font-bold text-black mb-3 group-hover:text-[#5FB157] transition-colors duration-300">
                  {deal.title}
                </h3>
                
                <p className="text-[14px] text-gray-500 leading-[1.6] mb-5">
                  {deal.description}
                </p>
                
                {/* Price Container */}
                <div className="flex items-end gap-3">
                  <span className="text-[14px] text-gray-400 line-through decoration-gray-300 decoration-1">
                    {deal.oldPrice}
                  </span>
                  <span className="text-[22px] font-extrabold text-[#5FB157] leading-none">
                    {deal.newPrice}
                  </span>
                </div>

              </div>

            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default Deals;