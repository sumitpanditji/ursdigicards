import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { templates } from '../data/templates';

const TemplateDetail = () => {
  const { id } = useParams();
  const template = templates.find(t => t.id === parseInt(id));
  const [selectedImage, setSelectedImage] = useState(0);
  const [isCustomizing, setIsCustomizing] = useState(false);
  const [customText, setCustomText] = useState({
    name: '',
    date: '',
    location: '',
    message: ''
  });

  if (!template) {
    return (
      <div className="min-h-screen bg-gray-50 pt-20 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Template Not Found</h1>
          <p className="text-gray-600 mb-8">The template you're looking for doesn't exist.</p>
          <Link to="/templates" className="btn-primary">
            Browse All Templates
          </Link>
        </div>
      </div>
    );
  }

  const relatedTemplates = templates
    .filter(t => t.category === template.category && t.id !== template.id)
    .slice(0, 4);

  const handleBuyNow = () => {
    // In a real app, this would integrate with a payment system
    alert(`Added "${template.title}" to cart for ₹${template.price}`);
  };

  const handleCustomize = () => {
    setIsCustomizing(!isCustomizing);
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Breadcrumb */}
        <nav className="mb-8">
          <ol className="flex items-center space-x-2 text-sm text-gray-500">
            <li><Link to="/" className="hover:text-primary">Home</Link></li>
            <li>/</li>
            <li><Link to="/templates" className="hover:text-primary">Templates</Link></li>
            <li>/</li>
            <li><span className="text-gray-900">{template.title}</span></li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <div className="aspect-[3/4] bg-white rounded-2xl shadow-xl overflow-hidden">
              <img
                src={template.image}
                alt={template.title}
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Thumbnail Images */}
            <div className="grid grid-cols-4 gap-2">
              {[template.image, template.image, template.image, template.image].map((img, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`aspect-[3/4] rounded-lg overflow-hidden ${
                    selectedImage === index ? 'ring-2 ring-primary' : ''
                  }`}
                >
                  <img
                    src={img}
                    alt={`${template.title} ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </motion.div>

          {/* Template Details */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
                  {template.category}
                </span>
                {template.popular && (
                  <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-medium">
                    Popular
                  </span>
                )}
              </div>
              
              <h1 className="text-4xl font-lobster text-gradient mb-4">
                {template.title}
              </h1>
              
              <div className="flex items-center space-x-4 mb-6">
                <span className="text-3xl font-bold text-primary">₹{template.price}</span>
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-yellow-400">★</span>
                  ))}
                  <span className="text-gray-600 text-sm ml-2">(4.9/5)</span>
                </div>
              </div>
            </div>

            <p className="text-gray-700 text-lg leading-relaxed">
              {template.description}
            </p>

            {/* Customization Form */}
            {isCustomizing && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="bg-white p-6 rounded-xl shadow-lg border border-gray-200"
              >
                <h3 className="text-xl font-semibold mb-4">Customize Your Card</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Name/Title
                    </label>
                    <input
                      type="text"
                      value={customText.name}
                      onChange={(e) => setCustomText({...customText, name: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="Enter name or title"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Date
                    </label>
                    <input
                      type="text"
                      value={customText.date}
                      onChange={(e) => setCustomText({...customText, date: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="Enter date"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Location
                    </label>
                    <input
                      type="text"
                      value={customText.location}
                      onChange={(e) => setCustomText({...customText, location: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="Enter location"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Message
                    </label>
                    <textarea
                      value={customText.message}
                      onChange={(e) => setCustomText({...customText, message: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="Enter your message"
                      rows="3"
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {/* Action Buttons */}
            <div className="space-y-4">
              <button
                onClick={handleBuyNow}
                className="w-full btn-primary text-lg py-4"
              >
                Buy Now - ₹{template.price}
              </button>
              
              <button
                onClick={handleCustomize}
                className="w-full btn-secondary text-lg py-4"
              >
                {isCustomizing ? 'Hide Customization' : 'Customize Template'}
              </button>
              
              <div className="flex space-x-4">
                <button className="flex-1 border border-gray-300 text-gray-700 py-3 rounded-lg hover:bg-gray-50 transition-colors duration-200">
                  Add to Wishlist
                </button>
                <button className="flex-1 border border-gray-300 text-gray-700 py-3 rounded-lg hover:bg-gray-50 transition-colors duration-200">
                  Share
                </button>
              </div>
            </div>

            {/* Features */}
            <div className="bg-gray-50 p-6 rounded-xl">
              <h3 className="font-semibold text-gray-900 mb-4">What's Included:</h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-center space-x-2">
                  <span className="text-green-500">✓</span>
                  <span>High-resolution digital file</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="text-green-500">✓</span>
                  <span>Instant download</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="text-green-500">✓</span>
                  <span>Commercial use license</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="text-green-500">✓</span>
                  <span>Print-ready format</span>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>

        {/* Related Templates */}
        {relatedTemplates.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mt-20"
          >
            <h2 className="text-3xl font-lobster text-gradient mb-8 text-center">
              More {template.category} Templates
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedTemplates.map((relatedTemplate) => (
                <Link
                  key={relatedTemplate.id}
                  to={`/template/${relatedTemplate.id}`}
                  className="bg-white rounded-xl shadow-lg overflow-hidden card-hover"
                >
                  <img
                    src={relatedTemplate.image}
                    alt={relatedTemplate.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-2">{relatedTemplate.title}</h3>
                    <div className="flex items-center justify-between">
                      <span className="text-primary font-bold">₹{relatedTemplate.price}</span>
                      <span className="text-gray-500 text-sm">{relatedTemplate.category}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </motion.section>
        )}
      </div>
    </div>
  );
};

export default TemplateDetail;
