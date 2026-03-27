import React from 'react';
import { motion } from 'framer-motion';

// Mock Data representing the categories
// I've used realistic grocery placeholder images to match the visual vibe of your screenshot
const categoriesData = [
  {
    id: 1,
    name: "Food & Grocery",
    products: "25 Products",
    image: "https://freepngimg.com/thumb/grocery/54006-5-grocery-free-download-image.png", // Placeholder for green egg box style
  },
  {
    id: 2,
    name: "Beauty & Health",
    products: "11 Products",
    image: "https://freepngimg.com/thumb/orange/20-orange-png-image-download-thumb.png", // Placeholder for orange fruit pack
  },
  {
    id: 3,
    name: "Clothing",
    products: "32 Products",
    image: "https://freepngimg.com/thumb/milk/3-2-milk-png-images-thumb.png", // Placeholder for milk/powder bags
  },
  {
    id: 4,
    name: "Toys",
    products: "18 Products",
    image: "https://freepngimg.com/thumb/meat/35472-3-meat-transparent-thumb.png", // Placeholder for seafood/meat pack
  },
  {
    id: 5,
    name: "Furniture",
    products: "14 Products",
    image: "https://freepngimg.com/thumb/fertilizer/148785-fertilizer-bag-free-clipart-hd-thumb.png", // Placeholder for green soil bag
  },
  {
    id: 6,
    name: "Tools & Parts",
    products: "45 Products",
    image: "https://freepngimg.com/thumb/meat/35405-7-meat-free-download-thumb.png", // Placeholder for red meat pack
  }
];

// --- Framer Motion Animation Variants ---
const headerVariants = {
  hidden: { opacity: 0, y: -20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 } // Staggered entrance for grid items
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

const Category = () => {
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
          <h2 className="text-3xl md:text-[32px] font-serif font-bold text-[#111111] tracking-tight">
            Shop By Category
          </h2>
          <p className="mt-2 text-[14px] text-gray-500 font-medium">
            Visit our shop to see amazing products
          </p>
          {/* Exact green separator line from the image */}
          <div className="w-[45px] h-[2px] bg-[#5FB157] mt-4 rounded-full"></div>
        </motion.div>

        {/* --- Grid Section --- */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          // Fully responsive: 2 cols on mobile, 3 on tablet, 6 on desktop
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6"
        >
          {categoriesData.map((category) => (
            <motion.div 
              key={category.id} 
              variants={itemVariants}
              // Group class allows us to target hover states for children elements
              className="flex flex-col items-center group cursor-pointer"
            >
              
              {/* Product Image Box */}
              <div 
                className="relative w-full aspect-square border border-gray-200 overflow-hidden flex items-center justify-center p-6 bg-white"
                title={category.name} // Adds the native browser tooltip seen in the screenshot
              >
                {/* Image scales slightly and moves up slightly on hover for premium feel */}
                <img 
                  src={category.image} 
                  alt={category.name}
                  className="w-full h-full object-contain transition-all duration-500 group-hover:scale-105 group-hover:-translate-y-2"
                />

                {/* 
                  The exact Green Hover Block from your image ("Beauty & Health" card).
                  It stays hidden below the box, and slides up when the parent 'group' is hovered.
                */}
                <div className="absolute bottom-0 left-0 w-full bg-[#5FB157] text-white text-[13px] font-medium py-2.5 text-center transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out">
                  {category.products}
                </div>
              </div>

              {/* Category Label Below */}
              <h3 className="mt-5 text-[14px] font-black text-black text-center group-hover:text-[#5FB157] transition-colors duration-300">
                {category.name}
              </h3>
              
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default Category;