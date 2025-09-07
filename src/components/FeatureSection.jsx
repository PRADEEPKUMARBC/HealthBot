// import React from "react";
// import { motion } from "framer-motion";
// import { assets } from "../assets/assets";

// const FeatureSection = () => {
//   return (
//     <div className="max-w-6xl mx-auto my-20 px-4 sm:px-[7%] ">
//       {/* Section Headline */}
//       <h2 className="text-4xl font-semibold poppins text-center text-blue-600 mb-8">
//         Why Choose HealthBot
//       </h2>

//       {/* Card Container */}
//       <motion.div
//         className="flex flex-col md:flex-row items-center gap-10 border border-blue-300 rounded-3xl p-8 shadow-2xl bg-gradient-to-r from-blue-50 to-white hover:shadow-blue-300 transition-shadow duration-500"
//         initial={{ opacity: 0, y: 50 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         viewport={{ once: true }}
//         transition={{ duration: 0.8 }}
//       >
//         {/* Robot Image */}
//         <motion.div
//           className="md:w-1/2 flex justify-center"
//           whileHover={{ y: -10 }}
//           transition={{ type: "spring", stiffness: 120 }}
//         >
//           <motion.img
//             src={assets.robot}
//             alt="HealthBot Robot"
//             className="w-80 md:w-full object-contain"
//             initial={{ x: -100, opacity: 0 }}
//             whileInView={{ x: 0, opacity: 1 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.8 }}
//           />
//         </motion.div>

//         {/* Feature Text */}
//         <motion.div
//           className="md:w-1/2 space-y-4 cursor-pointer"
//           whileHover={{ rotate: 2, scale: 1.02 }}
//           transition={{ type: "spring", stiffness: 150 }}
//         >
//           {/* Highlighted HealthBot Title */}
//           <h3 className="text-3xl font-bold text-blue-600 mb-4">
//             HealthBot
//           </h3>

//           <p className="text-xl text-gray-800">
//             <span className="font-semibold text-blue-500">
//               AI-Powered Healthcare Assistant:
//             </span>{" "}
//             HealthBot helps you stay informed and take charge of your health.
//           </p>
//           <p className="text-xl text-gray-800">
//             <span className="font-semibold text-blue-500">
//               Accurate Health Information:
//             </span>{" "}
//             Provides reliable knowledge about diseases, symptoms, and vaccinations.
//           </p>
//           <p className="text-xl text-gray-800">
//             <span className="font-semibold text-blue-500">
//               Vaccination Reminders:
//             </span>{" "}
//             Sends timely notifications to ensure you never miss important vaccines.
//           </p>
//           <p className="text-xl text-gray-800">
//             <span className="font-semibold text-blue-500">
//               Preventive Care Tips:
//             </span>{" "}
//             Offers easy-to-follow advice to help you avoid common illnesses.
//           </p>
//           <p className="text-xl text-gray-800">
//             <span className="font-semibold text-blue-500">
//               Guidance on Common Illnesses:
//             </span>{" "}
//             Helps you understand symptoms and manage minor health concerns.
//           </p>
//         </motion.div>
//       </motion.div>
//     </div>
//   );
// };

// export default FeatureSection;


import React from "react";
import { motion } from "framer-motion";
import { assets } from "../assets/assets";

const FeatureSection = () => {
  return (
    <div className="max-w-6xl mx-auto my-20 px-4 sm:px-6">
      <h2 className="text-4xl font-semibold text-center text-blue-600 mb-8">
        Why Choose HealthBot
      </h2>

      <motion.div
        className="flex flex-col md:flex-row items-center gap-10 border border-blue-300 rounded-3xl p-8 shadow-2xl bg-gradient-to-r from-blue-50 to-white hover:shadow-blue-300 transition-shadow duration-500"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        {/* Robot Image */}
        <motion.div className="md:w-1/2 flex justify-center" whileHover={{ y: -10 }}>
          <motion.img
            src={assets.robot}
            alt="HealthBot Robot"
            className="w-full max-w-xs md:max-w-full object-contain"
            initial={{ x: -100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          />
        </motion.div>

        {/* Text */}
        <motion.div className="md:w-1/2 space-y-4 cursor-pointer" whileHover={{ rotate: 2, scale: 1.02 }}>
          <h3 className="text-3xl font-bold text-blue-600 mb-4">HealthBot</h3>
          <p className="text-xl text-gray-800"><span className="font-semibold text-blue-500">AI-Powered Healthcare Assistant:</span> HealthBot helps you stay informed and take charge of your health.</p>
          <p className="text-xl text-gray-800"><span className="font-semibold text-blue-500">Accurate Health Information:</span> Provides reliable knowledge about diseases, symptoms, and vaccinations.</p>
          <p className="text-xl text-gray-800"><span className="font-semibold text-blue-500">Vaccination Reminders:</span> Sends timely notifications to ensure you never miss important vaccines.</p>
          <p className="text-xl text-gray-800"><span className="font-semibold text-blue-500">Preventive Care Tips:</span> Offers easy-to-follow advice to help you avoid common illnesses.</p>
          <p className="text-xl text-gray-800"><span className="font-semibold text-blue-500">Guidance on Common Illnesses:</span> Helps you understand symptoms and manage minor health concerns.</p>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default FeatureSection;
