import React from 'react';
import { motion } from 'framer-motion';
// Importing specific icons to match the design's thin stroke aesthetic
import { SlLocationPin, SlScreenSmartphone } from 'react-icons/sl';
import { TfiEnvelope } from 'react-icons/tfi';
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from 'react-icons/fa';
// Importing brand icons for payment methods to create the badges purely with code
import { SiVisa, SiMastercard, SiPaypal, } from 'react-icons/si';

// --- Data Arrays for clean mapping ---
const linkSections = [
  {
    title: 'FIND IN FAST',
    links: ['Accessories', 'Gaming', 'Laptops & Computer', 'Mac Computers', 'PC Computers', 'Ultrabooks', 'EMI Payment', 'Shipping Policy']
  },
  {
    title: 'MERCHANT CENTRAL',
    links: ['Merchant Sign In', 'How Does It Work', 'Pricing', 'Fulfillment by ShopClues', 'Merchant Tools', 'Policies & Rules', 'Testimonials', 'Merchant Ratings']
  },
  {
    title: 'INFORMATION',
    links: ['About Us', 'Contact Us', 'All Collection', 'Privacy policy', 'Terms & conditio', 'Blog', 'In the Press', 'Awards']
  }
];

const bottomNavLinks = ['HOME', 'ABOUT', 'SHOP', 'ELECTRONICS', 'BLOG', 'CONTACT', 'PAGES'];

// --- Animation Variants ---
const sectionVariant = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const Footer = () => {
  return (
    <footer className="w-full bg-white font-sans text-[#666666] border-t border-gray-100 mt-20">
      
      {/* --- TOP SECTION: Links & Contact --- */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12 py-16">
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-6"
        >
          {/* Map through the first 3 columns of standard links */}
          {linkSections.map((section, index) => (
            <motion.div key={index} variants={sectionVariant}>
              <h4 className="text-[14px] font-bold text-[#222222] mb-6 tracking-wide uppercase">
                {section.title}
              </h4>
              <ul className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a href="#" className="text-[14px] hover:text-[#facc15] hover:pl-1 transition-all duration-300">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}

          {/* 4th Column: Contact Us (With left border on large screens) */}
          <motion.div 
            variants={sectionVariant}
            className="lg:pl-10 lg:border-l lg:border-gray-200"
          >
            <h4 className="text-[14px] font-bold text-[#222222] mb-6 tracking-wide uppercase">
              CONTACT US
            </h4>
            <p className="text-[14px] leading-relaxed mb-6 pr-4">
              If you have any question, please<br/>
              contact us at <a href="mailto:support@example.com" className="text-[#facc15] hover:underline">support@example.com</a>
            </p>
            
            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <SlLocationPin className="text-[24px] text-[#222] mt-1 shrink-0" />
                <p className="text-[14px] leading-relaxed">
                  123 Sky Tower, West 21th<br/>
                  Street, Suite, NY
                </p>
              </div>
              
              <div className="flex items-start gap-4">
                <SlScreenSmartphone className="text-[24px] text-[#222] mt-1 shrink-0" />
                <p className="text-[14px] leading-relaxed">
                  +844 123 456 789<br/>
                  +844 123 456 788
                </p>
              </div>
            </div>
          </motion.div>

        </motion.div>

        {/* --- MIDDLE SECTION: Newsletter Box --- */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-16 border border-gray-200 p-6 lg:p-10 flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-10"
        >
          {/* Left: Icon & Title */}
          <div className="flex items-center gap-5 w-full lg:w-auto shrink-0 justify-center lg:justify-start">
            <TfiEnvelope className="text-[42px] text-[#222] stroke-[0.5]" />
            <div className="text-[#222222] font-bold text-[15px] leading-tight">
              SIGN UP FOR<br/>
              NEWSLETTER
            </div>
          </div>

          {/* Center: Text */}
          <div className="text-[14px] text-center lg:text-left flex-1 max-w-md">
            Subscribe to the weekly newsletter for all the latest updates
          </div>

          {/* Right: Form */}
          <form className="flex w-full lg:w-auto shrink-0 h-[46px]" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Your Email..." 
              className="flex-1 w-full lg:w-[300px] border border-gray-200 border-r-0 px-4 focus:outline-none focus:border-gray-400 text-[14px] transition-colors"
            />
            <button 
              type="submit" 
              className="bg-[#5cb85c] hover:bg-[#4cae4c] text-white px-8 font-medium text-[14px] transition-colors duration-300 rounded-none h-full"
            >
              Subscribe
            </button>
          </form>
        </motion.div>

        {/* --- BOTTOM NAV & DISCLAIMER --- */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          {/* Bottom Nav Links */}
          <div className="flex flex-wrap justify-center items-center gap-x-8 gap-y-4 mb-6">
            {bottomNavLinks.map((link, idx) => (
              <a 
                key={idx} 
                href="#" 
                className="text-[12px] font-bold text-[#222222] tracking-wide hover:text-[#facc15] transition-colors duration-300"
              >
                {link}
              </a>
            ))}
          </div>
          
          {/* Disclaimer Text */}
          <p className="text-[#999999] text-[13px] max-w-[800px] mx-auto leading-relaxed">
            *Price Promotions - Due to manufacturer restrictions, select new release and other specified products are excluded from price promotions.
          </p>
        </motion.div>

      </div>

      {/* --- ABSOLUTE BOTTOM BAR: Dark Section --- */}
      <div className="bg-[#222222] py-6">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12 flex flex-col md:flex-row justify-between items-center gap-6">
          
          {/* Copyright */}
          <div className="text-[#999999] text-[13px]">
            Copyright © 2022 <span className="text-[#facc15] font-medium">ekommart</span>. All Rights Reserved.
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-6">
            <a href="#" className="text-white hover:text-[#facc15] transition-colors"><FaFacebookF size={16} /></a>
            <a href="#" className="text-white hover:text-[#facc15] transition-colors"><FaTwitter size={16} /></a>
            <a href="#" className="text-white hover:text-[#facc15] transition-colors"><FaLinkedinIn size={16} /></a>
            <a href="#" className="text-white hover:text-[#facc15] transition-colors"><FaInstagram size={16} /></a>
          </div>

          {/* Payment Badges (Constructed with pure code to mimic the image without relying on external images) */}
          <div className="flex items-center gap-2">
            <div className="bg-white h-[26px] w-[40px] rounded flex items-center justify-center">
              <SiVisa className="text-[#1a1f71] text-[24px]" />
            </div>
            <div className="bg-white h-[26px] w-[40px] rounded flex items-center justify-center">
              <SiMastercard className="text-[#eb001b] text-[20px]" />
            </div>
            <div className="bg-white h-[26px] w-[40px] rounded flex items-center justify-center">
              <SiPaypal className="text-[#003087] text-[16px]" />
            </div>
            
            {/* Custom generic boxes for specific ones missing clean icons */}
            <div className="bg-white h-[26px] w-[40px] rounded flex items-center justify-center font-bold text-[#0064a8] text-[8px] italic">
              Maestro
            </div>
            <div className="bg-white h-[26px] w-[40px] rounded flex flex-col items-center justify-center leading-none">
               <span className="text-[#1a1f71] text-[10px] font-bold italic">VISA</span>
               <span className="text-black text-[5px]">Electron</span>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;