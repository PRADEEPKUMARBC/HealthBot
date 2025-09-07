// import React from "react";
// import { motion } from "framer-motion";
// import { cardsData } from "../assets/assets";

// const KeyFeatureSection = () => {
//   return (
//     <div className="py-10 bg-gray-50 dark:bg-gray-900 px-8 container mx-auto px-2 py-8 ">
//       <div className="max-w-6xl  mx-auto px-4">
//         {/* Headline */}
//         <h2 className="text-4xl font-bold text-center text-gray-900 dark:text-white mt-8 mb-18">
//             Key Features
//         </h2>

//         {/* Cards Grid - all 4 cards in one row */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
//   {cardsData.map((card, index) => (
//     <motion.div
//       key={index}
//       whileHover={{ scale: 1.05 }}
//       className="bg-blue-200 hover:bg-blue-500 transition-colors duration-300 border border-gray-200 rounded-lg shadow-md p-6 flex flex-col items-center text-center cursor-pointer dark:border-gray-700 dark:bg-blue-300 dark:hover:bg-blue-600"
//     >
//       <img src={card.img} alt={card.title} className="w-20 h-20 mb-4" />
//       <h5 className="mb-2 text-xl font-bold text-gray-900 dark:text-white">
//         {card.title}
//       </h5>
//       <p className="text-gray-700 dark:text-gray-200 break-words">
//         {card.description}
//       </p>
//     </motion.div>
//   ))}
// </div>

//       </div>
//     </div>
//   );
// };

// export default KeyFeatureSection;


import React from "react";
import { motion } from "framer-motion";
import { cardsData } from "../assets/assets";

const KeyFeatureSection = () => {
  return (
    <div className="py-10 bg-gray-50 dark:bg-gray-900 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-gray-900 dark:text-white mt-8 mb-12">
          Key Features
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {cardsData.map((card, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="bg-blue-200 hover:bg-blue-500 transition-colors duration-300 border border-gray-200 rounded-lg shadow-md p-6 flex flex-col items-center text-center cursor-pointer dark:border-gray-700 dark:bg-blue-300 dark:hover:bg-blue-600"
            >
              <img src={card.img} alt={card.title} className="w-20 h-20 mb-4" />
              <h5 className="mb-2 text-xl font-bold text-gray-900 dark:text-white">
                {card.title}
              </h5>
              <p className="text-gray-700 dark:text-gray-200 break-words">
                {card.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default KeyFeatureSection;
