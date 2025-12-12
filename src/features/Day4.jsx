import DayTemplate from "../features/Components/DayTemplate";
import React from "react";


const Day4 = () => {
  const tasks = [
    "Create components using arrow function syntax",
    "Write JSX that returns multiple HTML elements",
    "Learn and use React.Fragment",
    "Use JavaScript expressions inside JSX",
    "Use map() to loop and render lists",
    "Practice if/else and ternary for conditional rendering",
    "Pass and display props in child component",
    "Set default props",
    "Create reusable card and button components",
    "Organize components into folders"
  ];

  return <DayTemplate title="Day 4 – Tasks Completed" tasks={tasks} />;
};

export default Day4;
