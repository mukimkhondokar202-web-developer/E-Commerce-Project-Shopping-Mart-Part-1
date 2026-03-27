import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiHeart, FiEye } from "react-icons/fi";
import { BiTransfer } from "react-icons/bi";

// 1. Simulated API Data (Mocking a database response)
const MOCK_API_DATA = [
  {
    id: 1,
    name: "Blueberry Danish Round",
    category: "Food & Grocery",
    subCategory: "Milk & Cream",
    price: 156.69,
    oldPrice: null,
    isSale: false,
    image: "https://images.unsplash.com/photo-1587049352847-4d4b126a5424?w=500&q=80", // Jar placeholder
  },
  {
    id: 2,
    name: "Croissant",
    category: "Food & Grocery",
    subCategory: "Milk & Cream",
    price: 150.00,
    oldPrice: 158.77,
    isSale: true,
    image: "https://images.unsplash.com/photo-1555507036-ab1f40ce88cb?w=500&q=80", // Bread placeholder
  },
  {
    id: 3,
    name: "Flatbread",
    category: "Food & Grocery",
    subCategory: "Milk & Cream",
    price: 156.95,
    oldPrice: null,
    isSale: false,
    image: "https://images.unsplash.com/photo-1579712267685-42da80f60aa4?w=500&q=80", // Meat/Bread placeholder
  },
  {
    id: 4,
    name: "Closed Cheese Pocket",
    category: "Food & Grocery",
    subCategory: "Milk & Cream",
    price: 151.13,
    oldPrice: null,
    isSale: false,
    image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=500&q=80", // Bottle placeholder
  },
  {
    id: 5,
    name: "Blueberry Danish Round",
    category: "Food & Grocery, Garden & Kitchen",
    subCategory: "Milk & Cream",
    price: 177.33,
    oldPrice: null,
    isSale: false,
    image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500&q=80", // Juice placeholder
  },
  {
    id: 6,
    name: "Sourdough",
    category: "Food & Grocery",
    subCategory: "Vegetables",
    price: 113.11,
    oldPrice: null,
    isSale: false,
    image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=500&q=80", // Veggie placeholder
  },
  {
    id: 7,
    name: "Ciabatta",
    category: "Food & Grocery",
    subCategory: "Fresh Meat",
    price: 100.00,
    oldPrice: 167.55,
    isSale: true,
    image: "https://images.unsplash.com/photo-1607623814075-e51df1bd682f?w=500&q=80", // Meat placeholder
  },
  {
    id: 8,
    name: "Hard Dough Bread",
    category: "Food & Grocery",
    subCategory: "Butter & Eggs",
    price: 165.20,
    oldPrice: null,
    isSale: false,
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500&q=80", // Bread placeholder
  },
  {
    id: 9,
    name: "Amaretti Cookie",
    category: "Food & Grocery",
    subCategory: "Fruits",
    price: 162.66,
    oldPrice: null,
    isSale: false,
    image: "https://images.unsplash.com/photo-1596365548695-1f92da158097?w=500&q=80", // Grapes placeholder
  },
  {
    id: 10,
    name: "Macaroon Cookie",
    category: "Food & Grocery",
    subCategory: "Vegetables",
    price: 116.22,
    oldPrice: null,
    isSale: false,
    image: "https://images.unsplash.com/photo-1611314631372-8801595085e6?w=500&q=80", // Mushrooms placeholder
  },
];

const CATEGORIES = [
  "Milk & Cream",
  "Butter & Eggs",
  "Fruits",
  "Vegetables",
  "Fresh Meat",
  "Ocean Foods",
];

const ProductShop = () => {
  const [products, setProducts] = useState([]);
  const [activeTab, setActiveTab] = useState("Milk & Cream");
  const [loading, setLoading] = useState(true);

  // 2. Simulate API Fetch
  useEffect(() => {
    setLoading(true);
    // Simulate network delay
    setTimeout(() => {
      setProducts(MOCK_API_DATA);
      setLoading(false);
    }, 600);
  }, []);

  // 3. Filter Logic
  const filteredProducts = products.filter(
    (product) => product.subCategory === activeTab || activeTab === "Milk & Cream" // Showing all on default tab to match your image grid density
  );

  return (
    <section className="max-w-7xl mx-auto px-4 py-12 bg-white font-sans">
      
      {/* --- Header Section --- */}
      <div className="text-center mb-10">
        <h2 className="text-4xl font-bold text-gray-900 mb-3 tracking-tight font-serif">
          Featured Products
        </h2>
        <p className="text-gray-500 text-sm">
          Visit our shop to see amazing products
        </p>
      </div>

      {/* --- Category Tabs --- */}
      <div className="flex flex-wrap justify-center gap-6 mb-10 text-sm font-semibold">
        {CATEGORIES.map((category) => (
          <button
            key={category}
            onClick={() => setActiveTab(category)}
            className={`transition-colors duration-300 relative pb-2 ${
              activeTab === category
                ? "text-[#3BB77E]" // The specific green from the image
                : "text-gray-700 hover:text-[#3BB77E]"
            }`}
          >
            {category}
            {activeTab === category && (
              <motion.div
                layoutId="activeTabIndicator"
                className="absolute bottom-0 left-0 w-full h-[2px] bg-[#3BB77E]"
              />
            )}
          </button>
        ))}
      </div>

      {/* --- Product Grid --- */}
      {loading ? (
        <div className="flex justify-center items-center h-64 text-gray-400">Loading products...</div>
      ) : (
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 border-t border-l border-gray-100"
        >
          <AnimatePresence>
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </section>
  );
}

// --- Individual Product Card Component ---
const ProductCard = ({ product }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.3 }}
      className="group relative border-r border-b border-gray-100 p-5 flex flex-col items-center bg-white hover:shadow-lg transition-shadow duration-300"
    >
      {/* Sale Badge */}
      {product.isSale && (
        <div className="absolute top-4 left-4 bg-[#3BB77E] text-white text-[10px] font-bold px-3 py-1 rounded-sm z-10">
          Sale!
        </div>
      )}

      {/* Image & Hover Action Container */}
      <div className="relative w-full h-48 mb-4 flex justify-center items-center overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="max-h-full object-contain group-hover:scale-105 transition-transform duration-500"
        />

        {/* Hover Action Icons (Matches the flatbread item in image) */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex items-center bg-white border border-[#3BB77E]/20 rounded shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button className="p-2.5 text-gray-500 hover:text-[#3BB77E] hover:bg-green-50 transition-colors border-r border-gray-200">
            <FiHeart size={18} />
          </button>
          <button className="p-2.5 text-gray-500 hover:text-[#3BB77E] hover:bg-green-50 transition-colors border-r border-gray-200">
            <BiTransfer size={18} />
          </button>
          <button className="p-2.5 text-gray-500 hover:text-[#3BB77E] hover:bg-green-50 transition-colors">
            <FiEye size={18} />
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="text-center w-full flex-grow flex flex-col justify-end">
        <p className="text-[11px] text-gray-400 mb-1">{product.category}</p>
        <h3 className="text-sm font-bold text-gray-800 mb-2 truncate px-2">
          {product.name}
        </h3>
        
        {/* Pricing */}
        <div className="flex justify-center items-center gap-2 mb-4">
          <span className="text-[#3BB77E] font-bold text-sm">
            ${product.price.toFixed(2)}
          </span>
          {product.oldPrice && (
            <span className="text-gray-400 text-xs line-through">
              ${product.oldPrice.toFixed(2)}
            </span>
          )}
        </div>

        {/* Add to Cart Button */}
        <button className="w-3/4 mx-auto bg-[#253D4E] hover:bg-[#3BB77E] text-white text-xs font-semibold py-2 px-4 rounded transition-colors duration-300">
          Add To Cart
        </button>
      </div>
    </motion.div>
  );
};

export default ProductShop;