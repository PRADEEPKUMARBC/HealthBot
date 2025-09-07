import React, { useState, useRef } from "react";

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
      className="relative w-full h-80 rounded-xl p-0.5 bg-white text-gray-800 overflow-hidden shadow-lg cursor-pointer transition"
    >
      {visible && (
        <div
          className="pointer-events-none blur-xl bg-gradient-to-r from-green-400 via-teal-500 to-green-700 size-60 absolute z-0 transition-opacity duration-300"
          style={{ top: position.y - 120, left: position.x - 120 }}
        />
      )}

      <div className="relative z-10 bg-white p-4 h-full w-full rounded-[10px] flex flex-col items-center text-center">
        {image && (
          <img
            src={image}
            alt={title}
            className="w-full h-40 object-cover rounded-lg mb-4"
          />
        )}
        <h2 className="text-lg font-bold">{title}</h2>
        {subtitle && <p className="text-gray-600">{subtitle}</p>}
        {extra && (
          <p
            className={`text-sm font-medium mt-2 ${
              extra === "Communicable" ? "text-red-500" : "text-green-600"
            }`}
          >
            {extra}
          </p>
        )}
        {description && <p className="text-sm text-gray-500 mt-2">{description}</p>}
      </div>
    </div>
  );
};

export default GlowCard;
