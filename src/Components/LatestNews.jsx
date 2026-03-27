import React from 'react';
import { motion } from 'framer-motion';
import { RxDotFilled } from 'react-icons/rx';

// Data array to keep the component clean and map through items
const newsData = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', // Placeholder similar to 'jumping'
    category: 'Uncategorized',
    date: 'January 13, 2020',
    author: 'admin',
    title: 'Drew Every Life a Little Rain Must Fall',
    excerpt: 'Ac haca ullamcorper donec ante habi tasse donec imperdiet eturpis varius per a augue magna hac. Nec hac et vestibulum...',
    link: '#'
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', // Placeholder similar to 'smoke bombs'
    category: 'Uncategorized',
    date: 'January 13, 2020',
    author: 'admin',
    title: 'Drew Heads Are Better Than One',
    excerpt: 'Ac haca ullamcorper donec ante habi tasse donec imperdiet eturpis varius per a augue magna hac. Nec hac et vestibulum...',
    link: '#'
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1527010154944-f2241763d806?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', // Placeholder similar to 'sneaker'
    category: 'Uncategorized',
    date: 'January 13, 2020',
    author: 'admin',
    title: "The Draw That Broke the Camel's Back",
    excerpt: 'Ac haca ullamcorper donec ante habi tasse donec imperdiet eturpis varius per a augue magna hac. Nec hac et vestibulum...',
    link: '#'
  }
];

// Framer Motion Animation Variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2 // Delay between each card animating in
    }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 15,
      duration: 0.6
    }
  }
};

const LatestNews = () => {
  return (
    <section className="bg-white py-16 px-4 sm:px-6 lg:px-8 font-sans w-full max-w-[1400px] mx-auto">
      
      {/* Header Section */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-14"
      >
        <h2 className="text-4xl md:text-[40px] font-serif font-bold text-black mb-3 tracking-wide">
          Latest News
        </h2>
        <p className="text-[#666666] text-[15px] mb-5 font-light">
          Don't miss our latest updated
        </p>
        {/* The short green divider line */}
        <div className="h-[2px] w-[50px] bg-[#4CAF50] mx-auto"></div>
      </motion.div>

      {/* Grid Container */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12"
      >
        {newsData.map((item) => (
          <motion.article 
            key={item.id} 
            variants={cardVariants}
            className="flex flex-col group cursor-pointer"
          >
            {/* Image Wrapper with subtle zoom effect on hover */}
            <div className="w-full h-[260px] md:h-[280px] overflow-hidden mb-5 bg-gray-100">
              <img 
                src={item.image} 
                alt={item.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
              />
            </div>

            {/* Meta Data (Using React Icons for the dots to maintain exact design) */}
            <div className="flex items-center flex-wrap text-[#888888] text-[13px] mb-3">
              <span className="text-[#4CAF50] hover:text-[#388E3C] transition-colors">{item.category}</span>
              <RxDotFilled className="mx-1 text-[10px]" />
              <span>{item.date}</span>
              <RxDotFilled className="mx-1 text-[10px]" />
              <span>by {item.author}</span>
            </div>

            {/* Title */}
            <h3 className="text-[20px] font-bold text-[#222222] mb-3 leading-snug group-hover:text-[#4CAF50] transition-colors duration-300">
              {item.title}
            </h3>

            {/* Excerpt */}
            <p className="text-[#666666] text-[15px] leading-relaxed mb-5 line-clamp-2">
              {item.excerpt}
            </p>

            {/* Read More Link */}
            <div className="mt-auto">
              <a 
                href={item.link} 
                className="inline-block text-[#4CAF50] text-[15px] font-medium border-b border-[#4CAF50] pb-[2px] hover:text-[#388E3C] hover:border-[#388E3C] transition-colors duration-300"
              >
                Read More
              </a>
            </div>
          </motion.article>
        ))}
      </motion.div>

    </section>
  );
};

export default LatestNews;