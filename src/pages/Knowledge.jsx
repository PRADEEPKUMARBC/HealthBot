import React, { useState } from "react";
import { diseasesData, healthTipsData } from "../assets/assets";
import { useNavigate } from "react-router-dom";
import GlowCard from "../components/GlowCard";
import { motion } from "framer-motion";

const Knowledge = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("diseases"); 
  const navigate = useNavigate();

  // Filter diseases
  const filteredDiseases = diseasesData.filter(d =>
    d.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Filter health tips
  const filteredTips = healthTipsData.filter(t =>
    t.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen px-6 sm:px-[10%] py-10 bg-green-50">
      
      {/* Header with motion */}
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="
          bg-gradient-to-r from-green-600 to-emerald-500 
          text-white font-bold shadow-lg rounded-3xl 
          text-center py-6 px-4 sm:px-[10%] 
          w-full mx-auto
          text-3xl sm:text-4xl md:text-5xl lg:text-6xl
        "
      >
        Knowledge Base & Health Tips
      </motion.header>

      {/* Tabs */}
      <div className="flex justify-center mt-10 mb-6 gap-4">
        <button
          onClick={() => setActiveTab("diseases")}
          className={`px-4 py-2 rounded ${
            activeTab === "diseases"
              ? "bg-green-600 text-white"
              : "bg-white border"
          }`}
        >
          Diseases
        </button>
        <button
          onClick={() => setActiveTab("tips")}
          className={`px-4 py-2 rounded ${
            activeTab === "tips"
              ? "bg-green-600 text-white"
              : "bg-white border"
          }`}
        >
          Health Tips
        </button>
      </div>

      {/* Search Bar */}
      <div className="flex justify-center mb-6">
        <input
          type="text"
          placeholder={`Search ${activeTab === "diseases" ? "diseases" : "tips"}...`}
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          className="px-4 py-2 border rounded w-full max-w-md focus:outline-none"
        />
      </div>

      {/* Content */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl mx-auto">
        {/* Diseases */}
        {activeTab === "diseases" &&
  filteredDiseases.slice(0, 10).map((disease, index) => (
    <motion.div
      key={disease.id}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.05, boxShadow: "0 10px 20px rgba(0,0,0,0.2)" }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
    >
      <GlowCard
        title={disease.name}
        subtitle={disease.type}
        extra={disease.isCommunicable ? "Communicable" : "Non-Communicable"}
        image={disease.image}
        onClick={() => navigate(`/disease/${disease.id}`)}
      />
    </motion.div>
  ))}

        {/* Health Tips */}
        {activeTab === "tips" &&
  filteredTips.map((tip, index) => (
    <motion.div
      key={tip.id}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.05, boxShadow: "0 10px 20px rgba(0,0,0,0.2)" }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
    >
      <GlowCard
        title={tip.title}
        subtitle="Health Tip"
        extra={tip.category || ""}
        description={tip.description}
      />
    </motion.div>
  ))}
      </div>
    </div>
  );
};

export default Knowledge;
