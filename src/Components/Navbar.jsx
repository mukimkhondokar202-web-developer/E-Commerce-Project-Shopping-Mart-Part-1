import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaFacebookF, 
  FaTwitter, 
  FaInstagram, 
  FaPinterestP, 
  FaYoutube 
} from 'react-icons/fa';
import { 
  FiHeadphones, 
  FiSearch, 
  FiUser, 
  FiHeart, 
  FiShoppingBag, 
  FiChevronDown,
  FiMenu,
  FiX
} from 'react-icons/fi';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Navigation Data
  const navLinks = [
    { name: 'Home', hasDropdown: true, active: true },
    { name: 'About', hasDropdown: false, active: false },
    { name: 'Shop', hasDropdown: true, active: false },
    { name: 'Blog', hasDropdown: true, active: false },
    { name: 'Pages', hasDropdown: true, active: false },
    { name: 'Contact', hasDropdown: false, active: false },
  ];

  return (
    <section id='navbar' className="w-full font-sans border-b border-gray-200">
      
      {/* --- TIER 1: Top Bar --- */}
      <div className="hidden md:block w-full border-b border-gray-200 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 py-2 flex justify-between items-center text-xs text-gray-700">
          {/* Left / Center text */}
          <div className="flex-1 text-center font-medium">
            FREE express international delivery + EASY returns
          </div>
          
          {/* Right Social Icons */}
          <div className="flex items-center space-x-4 border-l border-gray-300 pl-4">
            <a href="#" className="text-blue-600 hover:text-blue-800 transition"><FaFacebookF /></a>
            <a href="#" className="text-sky-500 hover:text-sky-700 transition"><FaTwitter /></a>
            <a href="#" className="text-gray-800 hover:text-pink-600 transition"><FaInstagram /></a>
            <a href="#" className="text-red-600 hover:text-red-800 transition"><FaPinterestP /></a>
            <a href="#" className="text-red-500 hover:text-red-700 transition"><FaYoutube /></a>
          </div>
        </div>
      </div>

      {/* --- TIER 2: Main Middle Header --- */}
      <div className="w-full border-b border-gray-200 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 py-5 flex justify-between items-center">
          
          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-2xl text-gray-800"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <FiMenu />
          </button>

          {/* Left: Contact Info (Hidden on Mobile) */}
          <div className="hidden md:flex items-center gap-3 w-1/3">
            <div className="text-green-500 text-3xl">
              <FiHeadphones />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-gray-400 tracking-wider uppercase">Call Us</span>
              <span className="text-sm font-extrabold text-black">+84 1800 33355</span>
            </div>
          </div>

          {/* Center: Logo */}
          <div className="flex justify-center w-1/3">
            <h1 className="text-3xl font-black tracking-tighter text-black lowercase">
              ekommart
            </h1>
          </div>

          {/* Right: Utilities */}
          <div className="flex items-center justify-end gap-5 w-1/3 text-xl text-black">
            <button className="hover:text-green-500 transition hidden sm:block"><FiSearch /></button>
            <button className="hover:text-green-500 transition hidden sm:block"><FiUser /></button>
            
            {/* Wishlist Icon */}
            <button className="relative hover:text-green-500 transition hidden sm:block">
              <FiHeart />
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                0
              </span>
            </button>

            {/* Cart Icon & Price */}
            <button className="relative flex items-center gap-2 hover:text-green-500 transition">
              <div className="relative">
                <FiShoppingBag />
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  0
                </span>
              </div>
              <span className="text-sm font-extrabold hidden lg:block">$0.00</span>
            </button>
          </div>
        </div>
      </div>

      {/* --- TIER 3: Bottom Navigation Bar (Desktop) --- */}
      <div className="hidden md:block w-full bg-white">
        <div className="max-w-[1400px] mx-auto px-4">
          <ul className="flex justify-center items-center gap-8 py-4 text-[15px] font-bold text-black">
            {navLinks.map((link, index) => (
              <li key={index} className="group relative cursor-pointer">
                <div className={`flex items-center gap-1 transition ${link.active ? 'text-green-500' : 'hover:text-green-500'}`}>
                  {link.name}
                  {link.hasDropdown && <FiChevronDown className="text-xs" />}
                </div>
                
                {/* Simple CSS Dropdown Animation */}
                {link.hasDropdown && (
                  <div className="absolute top-full left-0 mt-2 w-48 bg-white border border-gray-100 shadow-lg rounded opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 z-50">
                    <ul className="py-2 text-sm text-gray-600 font-medium">
                      <li className="px-4 py-2 hover:text-green-500 hover:bg-gray-50">Submenu Item 1</li>
                      <li className="px-4 py-2 hover:text-green-500 hover:bg-gray-50">Submenu Item 2</li>
                    </ul>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* --- REACT ANIMATION: Mobile Drawer Menu --- */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Dark Overlay */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/50 z-40 md:hidden"
            />
            
            {/* Drawer */}
            <motion.div 
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed top-0 left-0 h-full w-[80%] max-w-[300px] bg-white z-50 shadow-2xl flex flex-col"
            >
              <div className="flex justify-between items-center p-4 border-b border-gray-200">
                <h2 className="text-2xl font-black lowercase">ekommart</h2>
                <button onClick={() => setIsMobileMenuOpen(false)} className="text-2xl text-gray-600">
                  <FiX />
                </button>
              </div>

              <div className="flex flex-col py-4 overflow-y-auto">
                {navLinks.map((link, index) => (
                  <div key={index} className="px-6 py-3 border-b border-gray-100">
                    <div className="flex justify-between items-center font-bold text-gray-800">
                      <span className={link.active ? 'text-green-500' : ''}>{link.name}</span>
                      {link.hasDropdown && <FiChevronDown />}
                    </div>
                  </div>
                ))}
              </div>

              {/* Mobile Contact Info */}
              <div className="mt-auto p-6 bg-gray-50 border-t border-gray-200">
                <div className="flex items-center gap-3">
                  <FiHeadphones className="text-green-500 text-2xl" />
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-gray-500 uppercase">Call Us</span>
                    <span className="text-sm font-extrabold text-black">+84 1800 33355</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </section>
  );
};

export default Navbar;