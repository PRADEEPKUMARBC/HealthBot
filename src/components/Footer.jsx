import React from "react";
import { motion } from "framer-motion";
import { assets } from "../assets/assets";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="px-6 md:px-16 mt-8 lg:px-24 xl:px-32 w-full bg-gray-900  ">
      {/* Main Container */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
        className="flex flex-col md:flex-row items-start justify-between gap-10 py-10 border-b border-gray-500/30"
      >
        {/* Logo & description */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="max-w-96 w-full md:w-1/2"
        >
          <div className="flex items-center gap-4">
            <img
              src={assets.healthbotlogo}
              className="h-14 w-14 rounded-full"
              alt="Logo"
            />
            <span className="self-center text-2xl font-semibold whitespace-nowrap text-white">
              HEALTH BOT
            </span>
          </div>

          <p className="mt-6 text-sm text-gray-300 leading-relaxed">
            Artificial Intelligence (AI) is transforming healthcare by making medical services smarter, faster, and more accessible. From early disease detection to personalized treatment plans, AI helps doctors analyze data with high accuracy. 
          </p>

          {/* Social Icons */}
          <div className="flex items-center gap-3 mt-4">
            <motion.a
              href="#"
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              className="text-gray-300 hover:text-blue-400"
            >
              🌐
            </motion.a>
            <motion.a
              href="#"
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              className="text-gray-300 hover:text-blue-400"
            >
              🐦
            </motion.a>
            <motion.a
              href="#"
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              className="text-gray-300 hover:text-blue-400"
            >
              💼
            </motion.a>
          </div>
        </motion.div>

        {/* Links Section */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="w-full md:w-1/2 flex flex-wrap md:flex-nowrap justify-between gap-8"
        >
          <div className="w-1/2 md:w-auto">
            <h2 className="font-semibold text-white mb-5">RESOURCES</h2>
            <ul className="text-sm text-gray-300 space-y-2 list-none">
              <ul className="text-sm text-gray-300 space-y-2 list-none">
                <li><a href="https://healthbot.com/" className="hover:text-blue-400">Healthcare Education</a></li>
                <li><a href="https://healthbot.com/" className="hover:text-blue-400">Disease Awareness</a></li>
                <li><a href="https://healthbot.com/" className="hover:text-blue-400">Preventive Tips</a></li>
                <li><a href="https://healthbot.com/" className="hover:text-blue-400">Vaccination Guidance</a></li>
                <li><a href="https://healthbot.com/" className="hover:text-blue-400">Symptoms Identification</a></li>
              </ul>


            </ul>
          </div>

          <div className="w-1/2 md:w-auto">
            <h2 className="font-semibold text-white mb-5">COMPANY</h2>
            <ul className="text-sm text-gray-300 space-y-2 list-none">
              <li><Link to="/" className="hover:text-blue-400">Home</Link></li>
              <li><Link to="/about" className="hover:text-blue-400">About</Link></li>
              <li><Link to="/chatbot" className="hover:text-blue-400">Chatbot</Link></li>
              <li><Link to="/knowledge" className="hover:text-blue-400">Knowledge</Link></li>
              <li><Link to="/contact" className="hover:text-blue-400">Contact</Link></li>
            </ul>
          </div>
        </motion.div>
      </motion.div>

      {/* Bottom note */}
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
        viewport={{ once: true }}
        className="py-4 text-center text-xs md:text-sm text-gray-500"
      >
        Copyright 2024 ©{" "}
        <a
          href="https://healthbot.com"
          className="text-blue-500 hover:underline"
        >
          healthbot
        </a>
        . All Rights Reserved.
      </motion.p>
    </footer>
  );
};

export default Footer;
