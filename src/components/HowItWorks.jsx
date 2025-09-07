// import React, { useState } from "react";
// import { motion } from "framer-motion";
// import { Search, Cpu, Zap, ChevronLeft, ChevronRight } from "lucide-react";

// const HowItWorks = () => {
//   const [current, setCurrent] = useState(0);
//   const [query, setQuery] = useState("");

//   const nextSlide = () => {
//     setCurrent((prev) => (prev === 2 ? 0 : prev + 1));
//   };

//   const prevSlide = () => {
//     setCurrent((prev) => (prev === 0 ? 2 : prev - 1));
//   };

//   const handleSubmit = () => {
//     setCurrent(1);
//     setTimeout(() => {
//       setCurrent(2);
//     }, 2500);
//   };

//   const cards = [
//     {
//       id: 1,
//       bg: "bg-gradient-to-br from-blue-100 to-blue-300",
//       icon: <Search size={52} className="text-blue-600" />,
//       title: "Ask any Question",
//       content: (
//         <div className="flex flex-col items-center gap-3 mt-4">
//           <input
//             type="text"
//             value={query}
//             onChange={(e) => setQuery(e.target.value)}
//             placeholder="Search here..."
//             className="w-72 p-3 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
//           />
//           <button
//             onClick={handleSubmit}
//             className="px-5 py-2 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700 transition"
//           >
//             Submit
//           </button>
//         </div>
//       ),
//     },
//     {
//       id: 2,
//       bg: "bg-gradient-to-br from-green-100 to-green-300",
//       icon: <Cpu size={52} className="text-green-600" />,
//       title: "AI Processing",
//       content: (
//         <motion.div
//           className="text-gray-700 mt-4 text-lg font-medium"
//           animate={{ opacity: [0.2, 1, 0.2] }}
//           transition={{ repeat: Infinity, duration: 1.5 }}
//         >
//           Thinking...
//         </motion.div>
//       ),
//     },
//     {
//       id: 3,
//       bg: "bg-gradient-to-br from-yellow-100 to-yellow-300",
//       icon: <Zap size={52} className="text-yellow-600" />,
//       title: "Instant Answer",
//       content: (
//         <motion.p
//           className="text-gray-700 mt-4 text-lg font-semibold"
//           initial={{ scale: 0.8, opacity: 0 }}
//           animate={{ scale: 1, opacity: 1 }}
//           transition={{ duration: 0.8 }}
//         >
//           Here’s your answer 🎉
//         </motion.p>
//       ),
//     },
//   ];

//   return (
//     <div className="flex flex-col items-center gap-6">
//       {/* Headline */}
//       <h1 className="text-4xl m-6 text-gray-500 font-extrabold text-center bg-gradient-to-r   bg-clip-text  tracking-wide">
//         How It Works
//       </h1>

//       {/* Carousel */}
//       <div className="relative w-[40rem] h-96 overflow-hidden">
//         <motion.div
//           key={cards[current].id}
//           className={`w-full h-full flex flex-col items-center justify-center shadow-xl rounded-2xl p-6 ${cards[current].bg}`}
//           initial={{ opacity: 0, x: 100 }}
//           animate={{ opacity: 1, x: 0 }}
//           exit={{ opacity: 0, x: -100 }}
//           transition={{ duration: 0.5 }}
//         >
//           {cards[current].icon}
//           <h2 className="text-xl font-bold mt-2">{cards[current].title}</h2>
//           {cards[current].content}
//         </motion.div>

//         {/* Left Arrow */}
//         <button
//           onClick={prevSlide}
//           className="absolute top-1/2 m-12 mt-4 -translate-y-1/2 left-2 bg-gray-800 text-white p-2 rounded-full shadow-md hover:bg-gray-700"
//         >
//           <ChevronLeft size={24} />
//         </button>

//         {/* Right Arrow */}
//         <button
//           onClick={nextSlide}
//           className="absolute m-12 top-1/2 mt-4 -translate-y-1/2 right-2 bg-gray-800 text-white p-2 rounded-full shadow-md hover:bg-gray-700"
//         >
//           <ChevronRight size={24} />
//         </button>
//       </div>
//     </div>
//   );
// };

// export default HowItWorks;


import React, { useState } from "react";
import { motion } from "framer-motion";
import { Search, Cpu, Zap, ChevronLeft, ChevronRight } from "lucide-react";

const HowItWorks = () => {
  const [current, setCurrent] = useState(0);
  const [query, setQuery] = useState("");

  const nextSlide = () => setCurrent(prev => (prev === 2 ? 0 : prev + 1));
  const prevSlide = () => setCurrent(prev => (prev === 0 ? 2 : prev - 1));
  const handleSubmit = () => {
    setCurrent(1);
    setTimeout(() => setCurrent(2), 2500);
  };

  const cards = [
    {
      id: 1,
      bg: "bg-gradient-to-br from-blue-100 to-blue-300",
      icon: <Search size={52} className="text-blue-600" />,
      title: "Ask any Question",
      content: (
        <div className="flex flex-col items-center gap-3 mt-4 w-full max-w-xs sm:max-w-md">
          <input
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search here..."
            className="w-full p-3 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button
            onClick={handleSubmit}
            className="px-5 py-2 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700 transition"
          >
            Submit
          </button>
        </div>
      ),
    },
    {
      id: 2,
      bg: "bg-gradient-to-br from-green-100 to-green-300",
      icon: <Cpu size={52} className="text-green-600" />,
      title: "AI Processing",
      content: (
        <motion.div
          className="text-gray-700 mt-4 text-lg font-medium"
          animate={{ opacity: [0.2, 1, 0.2] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          Thinking...
        </motion.div>
      ),
    },
    {
      id: 3,
      bg: "bg-gradient-to-br from-yellow-100 to-yellow-300",
      icon: <Zap size={52} className="text-yellow-600" />,
      title: "Instant Answer",
      content: (
        <motion.p
          className="text-gray-700 mt-4 text-lg font-semibold"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          Here’s your answer 🎉
        </motion.p>
      ),
    },
  ];

  return (
    <div className="flex flex-col items-center gap-6 px-4 sm:px-6 md:px-12 lg:px-24 py-12 w-full">
      {/* Headline */}
      <h1 className="text-4xl sm:text-5xl md:text-5xl font-extrabold text-gray-800 text-center mb-8">
        How It Works
      </h1>

      {/* Carousel */}
      <div className="relative w-full max-w-full sm:max-w-3xl md:max-w-4xl lg:max-w-5xl h-auto">
        <motion.div
          key={cards[current].id}
          className={`w-full flex flex-col items-center justify-center rounded-2xl p-6 shadow-xl ${cards[current].bg}`}
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
          transition={{ duration: 0.5 }}
        >
          {cards[current].icon}
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mt-4">{cards[current].title}</h2>
          <div className="mt-4">{cards[current].content}</div>
        </motion.div>

        {/* Left Arrow */}
        <button
          onClick={prevSlide}
          className="absolute top-1/2 left-2 -translate-y-1/2 bg-gray-800 text-white p-2 mx-14 rounded-full shadow-md hover:bg-gray-700"
        >
          <ChevronLeft size={24} />
        </button>

        {/* Right Arrow */}
        <button
          onClick={nextSlide}
          className="absolute top-1/2 right-2 -translate-y-1/2 bg-gray-800 mx-14 text-white p-2 rounded-full shadow-md hover:bg-gray-700"
        >
          <ChevronRight size={24} />
        </button>
      </div>
    </div>
  );
};

export default HowItWorks;
