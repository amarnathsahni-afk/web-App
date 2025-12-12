// src/components/Button.js
import React from "react";

const Button = ({ task, label }) => {
  return (
    <button
      onClick={task}
      className="mt-3 px-4 py-2 bg-blue-600 hover:bg-blue-700 
                 text-white rounded-lg transition-all"
    >
      {label}
    </button>
  );
};

export default Button;
