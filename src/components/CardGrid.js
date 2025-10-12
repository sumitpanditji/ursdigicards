import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const CardGrid = ({ templates, showFilters = false, onFilterChange }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <div className="w-full">
      {/* Filters */}
      {showFilters && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 bg-white rounded-lg shadow-sm p-6"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Category
              </label>
              <select
                onChange={(e) => onFilterChange?.('category', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                <option value="">All Categories</option>
                <option value="Birthday">Birthday</option>
                <option value="Wedding">Wedding</option>
                <option value="Anniversary">Anniversary</option>
                <option value="Party">Party</option>
                <option value="Baby Shower">Baby Shower</option>
                <option value="Corporate Events">Corporate Events</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Price Range
              </label>
              <select
                onChange={(e) => onFilterChange?.('price', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                <option value="">All Prices</option>
                <option value="0-1000">Under ₹1000</option>
                <option value="1000-2000">₹1000 - ₹2000</option>
                <option value="2000+">₹2000+</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Sort By
              </label>
              <select
                onChange={(e) => onFilterChange?.('sort', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                <option value="popular">Most Popular</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="newest">Newest First</option>
              </select>
            </div>
          </div>
        </motion.div>
      )}

      {/* Cards Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
      >
        {templates.map((template) => (
          <motion.div
            key={template.id}
            variants={itemVariants}
            className="bg-white rounded-lg shadow-md overflow-hidden card-hover group"
          >
            <div className="relative">
              <img
                src={template.image}
                alt={template.title}
                className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              {template.popular && (
                <div className="absolute top-2 left-2 bg-primary text-white px-2 py-1 rounded-full text-xs font-medium">
                  Popular
                </div>
              )}
              {template.featured && (
                <div className="absolute top-2 right-2 bg-yellow-400 text-gray-800 px-2 py-1 rounded-full text-xs font-medium">
                  Featured
                </div>
              )}
            </div>
            
            <div className="p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                  {template.category}
                </span>
                <span className="text-lg font-bold text-primary">
                  ₹{template.price}
                </span>
              </div>
              
              <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                {template.title}
              </h3>
              
              <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                {template.description}
              </p>
              
              <div className="flex space-x-2">
                <Link
                  to={`/template/${template.id}`}
                  className="flex-1 bg-primary text-white text-center py-2 px-4 rounded-lg hover:bg-orange-600 transition-colors duration-200"
                >
                  View Details
                </Link>
                <button className="px-4 py-2 border border-primary text-primary rounded-lg hover:bg-primary hover:text-white transition-colors duration-200">
                  ♡
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {templates.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12"
        >
          <div className="text-gray-400 text-6xl mb-4">🎨</div>
          <h3 className="text-xl font-semibold text-gray-600 mb-2">No templates found</h3>
          <p className="text-gray-500">Try adjusting your filters to see more results.</p>
        </motion.div>
      )}
    </div>
  );
};

export default CardGrid;
