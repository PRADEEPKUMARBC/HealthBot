import React, { useState } from "react";
import { motion } from "framer-motion";
import { assets } from "../assets/assets";
import { NavLink, useNavigate } from "react-router-dom";

const Navbar = () => {

    const navigate = useNavigate()

  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Chatbot", path: "/chatbot" },
    { name: "Knowledge", path: "/knowledge" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <motion.nav
      className="fixed top-0 left-0 w-full z-50 bg-white border-gray-200 dark:bg-gray-900 shadow-md"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-1">
        {/* Logo */}
        <motion.div
          className="flex items-center space-x-3 rtl:space-x-reverse"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <img
            src={assets.healthbotlogo}
            className="h-14 w-14 rounded-full cursor-pointer "
            alt="Logo"
            onClick={() => navigate('/')}
          />
          <span 
            onClick={() => navigate('/')}
            className="self-center text-2xl font-semibold whitespace-nowrap dark:text-white cursor-pointer ">
            HEALTH BOT
          </span>
        </motion.div>

        {/* Mobile Menu Button (always visible) */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-gray-700 dark:text-white focus:outline-none md:hidden"
        >
          <svg
            className="w-8 h-8"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d={
                isOpen
                  ? "M6 18L18 6M6 6l12 12" // X icon
                  : "M4 6h16M4 12h16M4 18h16" // Hamburger icon
              }
            />
          </svg>
        </button>

        {/* Right Side Profile (Desktop only) */}
        <div className="hidden md:flex items-center md:order-2 space-x-3 rtl:space-x-reverse">
          <button className="flex text-sm bg-gray-800 rounded-full focus:ring-4 focus:ring-gray-300 dark:focus:ring-gray-600">
            <span className="sr-only">Open user menu</span>
            <img
              className="w-8 h-8 rounded-full"
              src={assets.Pradeepkumar}
              alt="user"
            />
          </button>
        </div>

        {/* Navbar Links */}
        <motion.div
          className={`${
            isOpen ? "flex" : "hidden"
          } w-full flex-col md:flex md:flex-row md:w-auto md:order-1 mt-4 md:mt-0`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <ul className="flex flex-col font-medium p-4 md:p-0 border border-gray-100 rounded-lg bg-gray-50 md:flex-row md:border-0 md:bg-white dark:bg-gray-800 md:dark:bg-gray-900 md:space-x-8">
            {navItems.map((item, i) => (
              <motion.li
                key={item.name}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.8 + i * 0.1 }}
              >
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    `block py-2 px-3 rounded-sm md:p-0 ${
                      isActive
                        ? "text-white bg-blue-700 md:bg-transparent md:text-blue-700 md:dark:text-blue-500"
                        : "text-gray-900 hover:bg-gray-100 md:hover:bg-transparent md:hover:text-blue-700 dark:text-white md:dark:hover:text-blue-500"
                    }`
                  }
                  onClick={() => setIsOpen(false)} // close menu on mobile
                >
                  {item.name}
                </NavLink>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
