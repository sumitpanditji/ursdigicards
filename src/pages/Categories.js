import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { categories, templates } from '../data/templates';

const Categories = () => {
  const [selectedCategory, setSelectedCategory] = useState(null);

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

  const filteredTemplates = selectedCategory 
    ? templates.filter(template => template.category === selectedCategory.name)
    : templates;

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      {/* Header */}
      <section className="py-16 bg-gradient-to-br from-primary/10 via-orange-50 to-yellow-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-6xl font-lobster text-gradient mb-6">
              Browse by Category
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Find the perfect template for your special occasion. 
              Each category is carefully curated with our best designs.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {categories.map((category) => (
              <motion.div
                key={category.id}
                variants={itemVariants}
                whileHover={{ scale: 1.02 }}
                className={`relative group cursor-pointer rounded-2xl overflow-hidden shadow-lg ${
                  selectedCategory?.id === category.id ? 'ring-4 ring-primary' : ''
                }`}
                onClick={() => setSelectedCategory(selectedCategory?.id === category.id ? null : category)}
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                  
                  <div className="absolute bottom-6 left-6 right-6">
                    <h3 className="text-2xl font-lobster text-white mb-2">{category.name}</h3>
                    <p className="text-white/90 mb-4">{category.count} beautiful templates</p>
                    <div className="flex items-center justify-between">
                      <span className="bg-primary text-white px-4 py-2 rounded-full text-sm font-medium">
                        View Templates
                      </span>
                      <div className="text-white/80 text-sm">
                        {selectedCategory?.id === category.id ? 'Selected' : 'Click to filter'}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Filtered Templates */}
      {selectedCategory && (
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="py-16 bg-white"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl font-lobster text-gradient mb-2">
                  {selectedCategory.name} Templates
                </h2>
                <p className="text-gray-600">
                  {filteredTemplates.length} templates found
                </p>
              </div>
              <button
                onClick={() => setSelectedCategory(null)}
                className="text-gray-500 hover:text-primary transition-colors duration-200"
              >
                Clear Filter
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredTemplates.map((template) => (
                <motion.div
                  key={template.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="bg-white rounded-xl shadow-lg overflow-hidden card-hover"
                >
                  <Link to={`/template/${template.id}`}>
                    <div className="relative">
                      <img
                        src={template.image}
                        alt={template.title}
                        className="w-full h-48 object-cover"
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
                      <h3 className="font-semibold text-gray-900 mb-2">{template.title}</h3>
                      <p className="text-gray-600 text-sm mb-4 line-clamp-2">{template.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-bold text-primary">${template.price}</span>
                        <span className="text-gray-500 text-sm">{template.category}</span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>

            {filteredTemplates.length === 0 && (
              <div className="text-center py-12">
                <div className="text-gray-400 text-6xl mb-4">🎨</div>
                <h3 className="text-xl font-semibold text-gray-600 mb-2">No templates found</h3>
                <p className="text-gray-500">Try selecting a different category.</p>
              </div>
            )}
          </div>
        </motion.section>
      )}

      {/* All Templates Section */}
      {!selectedCategory && (
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="py-16 bg-white"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-lobster text-gradient mb-4">
                All Templates
              </h2>
              <p className="text-gray-600">
                Browse our complete collection of digital invitation templates
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {templates.slice(0, 8).map((template) => (
                <motion.div
                  key={template.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="bg-white rounded-xl shadow-lg overflow-hidden card-hover"
                >
                  <Link to={`/template/${template.id}`}>
                    <div className="relative">
                      <img
                        src={template.image}
                        alt={template.title}
                        className="w-full h-48 object-cover"
                      />
                      {template.popular && (
                        <div className="absolute top-2 left-2 bg-primary text-white px-2 py-1 rounded-full text-xs font-medium">
                          Popular
                        </div>
                      )}
                    </div>
                    
                    <div className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                          {template.category}
                        </span>
                        <span className="text-lg font-bold text-primary">${template.price}</span>
                      </div>
                      <h3 className="font-semibold text-gray-900 mb-2">{template.title}</h3>
                      <p className="text-gray-600 text-sm line-clamp-2">{template.description}</p>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>

            <div className="text-center mt-12">
              <Link to="/templates" className="btn-primary text-lg px-8 py-4">
                View All Templates
              </Link>
            </div>
          </div>
        </motion.section>
      )}
    </div>
  );
};

export default Categories;
