import React from "react";
import { motion } from "framer-motion";
import { AlertTriangle, Home } from "lucide-react";
import { Link } from "react-router";

export default function Error() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-200 px-6">
      
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-md"
      >
        {/* Icon */}
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex justify-center mb-6"
        >
          <AlertTriangle size={70} className="text-red-500" />
        </motion.div>

        {/* 404 Text */}
        <motion.h1
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-6xl font-bold text-gray-800"
        >
          404
        </motion.h1>

        {/* Title */}
        <h2 className="text-2xl font-semibold text-gray-700 mt-4">
          Page Not Found
        </h2>

        {/* Description */}
        <p className="text-gray-500 mt-3">
          Sorry, the page you are looking for doesn't exist or has been moved.
        </p>

        {/* Button */}
        <Link to="/">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="mt-6 flex items-center gap-2 mx-auto bg-black text-white px-6 py-3 rounded-lg shadow-md hover:bg-gray-800 transition"
          >
            <Home size={18} />
            Back to Home
          </motion.button>
        </Link>
      </motion.div>

    </div>
  );
}