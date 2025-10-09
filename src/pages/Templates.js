import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import CardGrid from '../components/CardGrid';
import { templates } from '../data/templates';

const Templates = () => {
  const [filteredTemplates, setFilteredTemplates] = useState(templates);
  const [filters, setFilters] = useState({
    category: '',
    price: '',
    sort: 'popular'
  });

  useEffect(() => {
    let filtered = [...templates];

    // Filter by category
    if (filters.category) {
      filtered = filtered.filter(template => template.category === filters.category);
    }

    // Filter by price
    if (filters.price) {
      const [min, max] = filters.price.split('-').map(Number);
      if (max) {
        filtered = filtered.filter(template => template.price >= min && template.price <= max);
      } else {
        filtered = filtered.filter(template => template.price >= min);
      }
    }

    // Sort templates
    switch (filters.sort) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'popular':
        filtered.sort((a, b) => b.popular - a.popular);
        break;
      case 'newest':
        filtered.sort((a, b) => b.id - a.id);
        break;
      default:
        break;
    }

    setFilteredTemplates(filtered);
  }, [filters]);

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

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
              Digital Card Templates
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Browse our extensive collection of professionally designed digital invitation templates. 
              Find the perfect design for any occasion and make your event unforgettable.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <span className="bg-primary/10 text-primary px-4 py-2 rounded-full">
                {templates.length} Templates
              </span>
              <span className="bg-primary/10 text-primary px-4 py-2 rounded-full">
                6 Categories
              </span>
              <span className="bg-primary/10 text-primary px-4 py-2 rounded-full">
                Instant Download
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Templates Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <CardGrid 
            templates={filteredTemplates} 
            showFilters={true}
            onFilterChange={handleFilterChange}
          />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-lobster text-gradient mb-6">
              Can't Find What You're Looking For?
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              We're constantly adding new designs. Contact us if you need a custom template!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/contact" className="btn-primary text-lg px-8 py-4">
                Request Custom Design
              </a>
              <a href="/categories" className="btn-secondary text-lg px-8 py-4">
                Browse by Category
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Templates;
