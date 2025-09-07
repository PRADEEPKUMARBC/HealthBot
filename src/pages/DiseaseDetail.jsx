import React, { useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { diseasesData } from "../assets/assets";

const DiseaseDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const disease = diseasesData.find(d => d.id.toString() === id);
  if (!disease) return <p className="text-center mt-10">Disease not found</p>;

  // Suggest 3 other diseases
  const relatedDiseases = diseasesData
    .filter(d => d.id !== disease.id)
    .slice(0, 3);

  return (
    <div className="min-h-screen px-6 py-10 bg-green-50">
      {/* Headline */}
      <h1 className="text-3xl font-bold text-center mb-6">{disease.name}</h1>

      {/* Info Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto bg-white p-6 rounded shadow">
        {/* Left: Image */}
        <img
          src={disease.image}
          alt={disease.name}
          className="w-full h-80 object-cover rounded-lg"
        />

        {/* Right: Info */}
        <div className="space-y-5 text-gray-700 leading-relaxed">
          <div>
            <h3 className="text-xl font-semibold text-green-700">Symptoms</h3>
            <ul className="list-disc ml-6 mt-1 space-y-1">
              {disease.symptoms.map((symptom, idx) => (
                <li key={idx}>{symptom}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-green-700">Causes</h3>
            <p>{disease.causes}</p>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-green-700">Prevention</h3>
            <p>{disease.prevention}</p>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-green-700">Treatment</h3>
            <p>{disease.treatment}</p>
          </div>

          {disease.vaccination && (
            <div>
              <h3 className="text-xl font-semibold text-green-700">Vaccination</h3>
              <p>{disease.vaccination}</p>
            </div>
          )}
        </div>
      </div>

      {/* Related Diseases */}
      <h2 className="text-2xl font-semibold mt-10 mb-4 text-center">
        Related Diseases
      </h2>
      <div className="flex flex-wrap justify-center gap-6 max-w-6xl mx-auto">
        {relatedDiseases.map(d => (
          <GlowCard
            key={d.id}
            title={d.name}
            subtitle={d.type}
            extra={d.isCommunicable ? "Communicable" : "Non-Communicable"}
            image={d.image}
            onClick={() => navigate(`/disease/${d.id}`)}
          />
        ))}
      </div>
    </div>
  );
};

// 🔥 Reusable GlowCard (same as Knowledge.jsx)
const GlowCard = ({ title, subtitle, extra, image, description, onClick }) => {
  const [visible, setVisible] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const divRef = useRef(null);

  const handleMouseMove = (e) => {
    const bounds = divRef.current.getBoundingClientRect();
    setPosition({ x: e.clientX - bounds.left, y: e.clientY - bounds.top });
  };

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      onClick={onClick}
      className="relative w-80 h-96 rounded-xl p-0.5 bg-white backdrop-blur-md text-gray-800 overflow-hidden shadow-lg cursor-pointer"
    >
      {visible && (
        <div
          className="pointer-events-none blur-xl bg-gradient-to-r from-green-400 via-teal-500 to-blue-500 size-60 absolute z-0 transition-opacity duration-300"
          style={{ top: position.y - 120, left: position.x - 120 }}
        />
      )}

      <div className="relative z-10 bg-white p-6 h-full w-full rounded-[10px] flex flex-col items-center text-center">
        {image && (
          <img
            src={image}
            alt={title}
            className="w-full h-40 object-cover rounded-md shadow-md my-4"
          />
        )}

        <h2 className="text-2xl font-bold text-gray-800 mb-1">{title}</h2>
        {subtitle && (
          <p className="text-sm text-indigo-500 font-medium mb-2">{subtitle}</p>
        )}
        {extra && <p className="text-sm text-gray-600 mb-2">{extra}</p>}
        {description && (
          <p className="text-sm text-gray-600 mt-2">{description}</p>
        )}
      </div>
    </div>
  );
};

export default DiseaseDetail;
