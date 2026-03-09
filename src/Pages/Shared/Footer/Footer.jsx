import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaXTwitter, FaArrowUp } from "react-icons/fa6";
import Logo from "../../../components/Logo/Logo";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative w-full border-t border-gray-200 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div
          className="h-full w-full opacity-40"
          style={{
            backgroundImage: `
                linear-gradient(45deg, transparent 49%, #e5e7eb 49%, #e5e7eb 51%, transparent 51%),
                linear-gradient(-45deg, transparent 49%, #e5e7eb 49%, #e5e7eb 51%, transparent 51%)
              `,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="relative z-10 container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start">
          <div className="flex flex-col items-start space-y-4">
            <div style={{ perspective: "1000px" }}>
              <motion.div
                animate={{ rotateY: 360 }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "linear",
                }}
              >
                <Logo />
              </motion.div>
            </div>
            <p className="text-gray-600 max-w-xs leading-relaxed">
              Empowering local communities through seamless club management and
              event discovery. Join the sphere today.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8">
            <div>
              <h3 className="text-gray-900 font-bold mb-4 uppercase tracking-wider text-sm">
                Platform
              </h3>
              <ul className="space-y-2 text-gray-600">
                <li>
                  <a className="hover:text-blue-600 transition-colors cursor-pointer">
                    All Clubs
                  </a>
                </li>
                <li>
                  <a className="hover:text-blue-600 transition-colors cursor-pointer">
                    Upcoming Events
                  </a>
                </li>
                <li>
                  <a className="hover:text-blue-600 transition-colors cursor-pointer">
                    How it Works
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-gray-900 font-bold mb-4 uppercase tracking-wider text-sm">
                Support
              </h3>
              <ul className="space-y-2 text-gray-600">
                <li>
                  <a className="hover:text-blue-600 transition-colors cursor-pointer">
                    Contact Us
                  </a>
                </li>
                <li>
                  <a className="hover:text-blue-600 transition-colors cursor-pointer">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a className="hover:text-blue-600 transition-colors cursor-pointer">
                    Terms
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col md:items-end space-y-8">
            <div className="flex gap-6">
              <a
                href="#"
                className="text-2xl text-gray-700 hover:text-black transition-transform hover:-translate-y-1"
              >
                <FaGithub />
              </a>
              <a
                href="#"
                className="text-2xl text-gray-700 hover:text-[#0077B5] transition-transform hover:-translate-y-1"
              >
                <FaLinkedin />
              </a>
              <a
                href="#"
                className="text-2xl text-gray-700 hover:text-black transition-transform hover:-translate-y-1"
              >
                <FaXTwitter />
              </a>
            </div>

            <motion.button
              onClick={scrollToTop}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="bg-gray-900 text-white p-3 rounded-full shadow-lg hover:bg-blue-600 transition-colors"
              aria-label="Back to top"
            >
              <FaArrowUp />
            </motion.button>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} ClubSphere. All rights reserved.
          </p>
          <div className="flex gap-4 text-xs font-medium text-gray-400">
            <span>SECURE PAYMENT VIA STRIPE</span>
            <span>POWERED BY MERN</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
