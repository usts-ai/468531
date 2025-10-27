import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuVariants = {
    closed: { opacity: 0, height: 0 },
    open: { opacity: 1, height: "auto" }
  };

  return (
    <motion.header 
      className="fixed w-full bg-white/95 backdrop-blur-md z-50 border-b border-gray-100"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          <motion.div 
            className="flex-shrink-0"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-red-600 to-orange-500 bg-clip-text text-transparent">
              MarketPlace
            </h1>
          </motion.div>
          
          <nav className="hidden md:flex space-x-8">
            {['Accueil', 'Vendre', 'Acheter', 'À propos', 'Contact'].map((item, index) => (
              <motion.a
                key={item}
                href="#"
                className="text-gray-700 hover:text-red-600 font-medium transition-colors duration-200"
                whileHover={{ y: -2 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                {item}
              </motion.a>
            ))}
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            <motion.button 
              className="text-gray-700 hover:text-red-600 font-medium transition-colors duration-200"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Se connecter
            </motion.button>
            <motion.button 
              className="bg-gradient-to-r from-red-600 to-orange-500 text-white px-6 py-2 rounded-full font-medium hover:shadow-lg transition-all duration-200"
              whileHover={{ scale: 1.05, boxShadow: "0 10px 25px rgba(239, 68, 68, 0.3)" }}
              whileTap={{ scale: 0.95 }}
            >
              S'inscrire
            </motion.button>
          </div>

          <button
            className="md:hidden text-gray-700"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg className="h-6 w-6" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
              <path d="M4 6h16M4 12h16M4 18h16"></path>
            </svg>
          </button>
        </div>

        <motion.div
          className="md:hidden"
          initial="closed"
          animate={isMenuOpen ? "open" : "closed"}
          variants={menuVariants}
          transition={{ duration: 0.3 }}
        >
          <div className="px-2 pt-2 pb-3 space-y-1 bg-white border-t">
            {['Accueil', 'Vendre', 'Acheter', 'À propos', 'Contact'].map((item) => (
              <a
                key={item}
                href="#"
                className="block px-3 py-2 text-gray-700 hover:text-red-600 font-medium"
              >
                {item}
              </a>
            ))}
            <div className="flex flex-col space-y-2 px-3 pt-2">
              <button className="text-left text-gray-700 hover:text-red-600 font-medium">
                Se connecter
              </button>
              <button className="bg-gradient-to-r from-red-600 to-orange-500 text-white px-4 py-2 rounded-full font-medium text-center">
                S'inscrire
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.header>
  );
};

export default Header;
