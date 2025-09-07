import React from "react";
import { Button } from "../components/Button";
import { motion } from "framer-motion";

const Chatbot = () => {
  return (
    <div className="min-h-screen flex flex-col  w-full bg-gradient-to-r from-green-50 via-white sm:px-[10%] to-green-100">
      {/* Header */}
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="bg-gradient-to-r rounded-3xl from-green-600 to-emerald-500 text-white mt-20 px-4 sm:px-6 md:px-12 lg:px-20 py-6  text-center text-3xl sm:text-4xl md:text-5xl font-bold shadow-lg "
      >
        🌿 HealthBot – Chat & Guidance
      </motion.header>

      {/* Chat Section */}
      <main className="flex-1 p-4 sm:p-6 md:p-12 flex flex-col items-center w-full">
        {/* Chat window */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full max-w-3xl h-[70vh] bg-white/80 backdrop-blur-md border rounded-2xl shadow-lg p-6 sm:p-8 overflow-y-auto"
        >
          {/* Example Messages */}
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mb-3"
          >
            <p className="text-sm text-gray-600">HealthBot:</p>
            <p className="bg-green-100 text-gray-800 inline-block px-4 py-2 rounded-xl shadow-sm text-sm sm:text-base md:text-lg">
              Hello 👋! How can I help you today?
            </p>
          </motion.div>

          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mb-3 text-right"
          >
            <p className="text-sm text-gray-600">You:</p>
            <p className="bg-blue-100 text-gray-800 inline-block px-4 py-2 rounded-xl shadow-sm text-sm sm:text-base md:text-lg">
              Tell me about COVID-19 symptoms.
            </p>
          </motion.div>

          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mb-3"
          >
            <p className="text-sm text-gray-600">HealthBot:</p>
            <p className="bg-green-100 text-gray-800 inline-block px-4 py-2 rounded-xl shadow-sm text-sm sm:text-base md:text-lg">
              <ul className="list-disc pl-5">
                <li>Fever</li>
                <li>Cough</li>
                <li>Fatigue</li>
                <li>Shortness of breath</li>
                <li>Muscle or body aches</li>
                <li>Headache</li>
                <li>Sore throat</li>
                <li>Loss of taste or smell</li>
                <li>Congestion or runny nose</li>
                <li>Nausea or vomiting</li>
                <li>Diarrhea</li>
              </ul>
            </p>
          </motion.div>
        </motion.div>

        {/* Quick Options */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-6 flex flex-wrap justify-center gap-4 sm:gap-6 w-full max-w-3xl"
        >
          <Button className="flex-1 sm:flex-none bg-gradient-to-r from-green-500 to-emerald-600 text-white text-sm sm:text-base md:text-lg">
            🤒 Symptoms
          </Button>
          <Button className="flex-1 sm:flex-none bg-gradient-to-r from-green-500 to-emerald-600 text-white text-sm sm:text-base md:text-lg">
            💉 Vaccination
          </Button>
          <Button className="flex-1 sm:flex-none bg-gradient-to-r from-green-500 to-emerald-600 text-white text-sm sm:text-base md:text-lg">
            🛡 Preventive Tips
          </Button>
        </motion.div>

        {/* Input Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="mt-8 flex flex-col sm:flex-row gap-2 w-full max-w-3xl"
        >
          <input
            type="text"
            placeholder="Type your question..."
            className="flex-1 border rounded-xl px-4 py-3 focus:outline-none shadow-md text-sm sm:text-base md:text-lg"
          />
          <Button className="rounded-xl px-6 sm:px-12 py-3 bg-gradient-to-r from-green-600 to-emerald-500 text-white text-sm sm:text-base md:text-lg">
            Send
          </Button>
        </motion.div>

        {/* Accessibility Features */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-5 flex flex-col sm:flex-row justify-between items-center w-full max-w-3xl text-sm sm:text-base text-gray-700 gap-4"
        >
          <div>
            🌐 Language:
            <select className="ml-2 border rounded px-2 py-1 shadow-sm text-sm sm:text-base">
              <option>English</option>
              <option>हिन्दी</option>
              <option>ಕನ್ನಡ</option>
              <option>தமிழ்</option>
            </select>
          </div>
          <Button className="bg-gray-200 text-gray-700 shadow-sm text-sm sm:text-base">
            🔊 Text-to-Speech
          </Button>
        </motion.div>

        {/* Disclaimer */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="mt-6 pb-10 text-center text-gray-500 text-xs sm:text-sm md:text-base"
        >
          ⚠️ HealthBot provides general health guidance and awareness.  
          This is <span className="font-semibold">not a substitute for medical advice from a doctor.</span>
        </motion.p>
      </main>
    </div>
  );
};

export default Chatbot;
