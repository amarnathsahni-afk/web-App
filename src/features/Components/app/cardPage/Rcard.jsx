// src/components/cardPage/Rcard.jsx
import React from "react";
import Button from "./Button";

const Rcard = ({ title, desc }) => {
  return (
    <div className="bg-white shadow-md rounded-xl p-5 border hover:shadow-lg transition">
      <h2 className="text-lg font-semibold text-gray-800">{title}</h2>
      <p className="text-gray-600 mt-1 mb-3">{desc}</p>

      <Button 
        label="Click Me" 
        task={() => alert(`You clicked on ${title}`)} 
      />
    </div>
  );
};

export default Rcard;
