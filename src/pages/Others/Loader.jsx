import React from 'react';
import { motion } from 'framer-motion';

const Loader = ({ text = "Loading..." }) => {
  return (
    <div className="min-h-[50vh] flex flex-col items-center justify-center">
      {/* Spinner */}
      <motion.div
        className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"
        initial={{ rotate: 0 }}
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
      />
      
      {/* Text */}
      <p className="mt-4 text-gray-600 dark:text-gray-300 font-medium">{text}</p>
    </div>
  );
};

export default Loader;
