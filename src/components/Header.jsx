// import React from "react";
// import { motion } from "framer-motion";
// import { assets } from "../assets/assets";

// const Header = () => {
//   return (
//     <div className="relative container top-14 left-0 mx-auto w-full h-screen overflow-hidden pt-[80px]">
//     {/* <div className="container top-14 left-0 mx-auto px-2 py-8 sm:px-[7%] "> */}
//       {/* Background Video */}
//       {/* <video
//         autoPlay
//         muted
//         loop
//         playsInline
//         className="absolute top-0 left-0 w-full h-full object-cover z-[-1]"
//       >
//         <source src={assets.healthbotvideo} type="video/mp4" />
//       </video> */}
//         {/* Background image */}
//         <motion.div
//           className="absolute top-0 left-0 w-full h-full bg-cover bg-center"
//           style={{ backgroundImage: "url('src/assets/backgroundimage.jpg')" }}
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ duration: 1.5 }}
//         />

//       {/* Overlay for better readability */}
//       <div className="absolute inset-0 bg-black/40 z-0"></div>

//       {/* Content on top */}
//       <div className="absolute inset-0 z-10 flex flex-col items-center justify-center px-4 sm:px-6 md:px-12 lg:px-24 text-center">
//         {/* Animated Heading */}
//         <motion.div
//           className="space-y-4"
//           initial={{ opacity: 0, y: -50 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 1, ease: "easeOut" }}
//         >
//           <h1 className="text-white italic font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-snug">
//             Your chatbot anywhere and everywhere
//           </h1>
//           <h2 className="text-gray-200 font-normal italic text-lg sm:text-xl md:text-2xl lg:text-3xl">
//             A smaller line explaining the benefit or purpose
//           </h2>
//         </motion.div>

//         {/* Animated Button */}
//         <motion.div
//           className="mt-8 sm:mt-10"
//           initial={{ opacity: 0, scale: 0.8 }}
//           animate={{ opacity: 1, scale: 1 }}
//           transition={{ delay: 1, duration: 0.8, ease: "easeOut" }}
//         >
//           <button className="flex items-center gap-2 px-4 sm:px-6 md:px-8 py-2 sm:py-3 md:py-4 bg-blue-600 text-white font-medium text-base sm:text-lg md:text-2xl rounded-2xl shadow-md hover:bg-blue-700 transition-all duration-300 group">
//             Ask Chatbot
//             <img
//               src={assets.arrow_icon}
//               alt="arrow"
//               className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 transform transition-transform duration-300 group-hover:translate-x-2"
//             />
//           </button>
//         </motion.div>
//       </div>
//     </div>
//   );
// };

// export default Header;


import React from "react";
import { motion } from "framer-motion";
import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";

const Header = () => {

  const navigate = useNavigate()

  return (
    <div className="relative w-full h-screen overflow-hidden mt-16 ">
      {/* Background image */}
      <motion.div
        className="absolute mt-0  top-0 left-0 w-full h-full bg-cover bg-contain "
        style={{ backgroundImage: "url('src/assets/backgroundimage.jpg')" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40 z-0"></div>

      {/* Content */}
      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center px-4 sm:px-6 md:px-12 lg:px-24">
        <motion.div
          className="space-y-4"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <h1 className="text-white italic font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-snug">
            Your chatbot anywhere and everywhere
          </h1>
          <h2 className="text-gray-200 font-normal italic text-lg sm:text-xl md:text-2xl lg:text-3xl">
            A smaller line explaining the benefit or purpose
          </h2>
        </motion.div>

        <motion.div
          className="mt-8 sm:mt-10"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1, duration: 0.8, ease: "easeOut" }}
        >
          <button onClick={() => navigate('/chatbot')} className="flex items-center gap-2 px-4 sm:px-6 md:px-8 py-2 sm:py-3 md:py-4 bg-blue-600 text-white font-medium text-base sm:text-lg md:text-2xl rounded-2xl shadow-md hover:bg-blue-700 transition-all duration-300 group">
            Ask Chatbot
            <img
              src={assets.arrow_icon}
              alt="arrow"
              className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 transform transition-transform duration-300 group-hover:translate-x-2"
            />
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default Header;
