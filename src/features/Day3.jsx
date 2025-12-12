import React from "react";
import DayTemplate from "../features/Components/DayTemplate";

const Day3 = () => {
  const tasks = [
    "Use npx create-react-app my-app to scaffold",
    "Explore src/ and public/ folders",
    "Start server using npm start",
    "Replace App.js content with custom message",
    "Add new component Header.js and import in App.js",
    "Practice importing CSS file in component",
    "Learn how hot-reloading works",
    "Modify and observe live changes",
    "Delete unwanted files and clean up boilerplate",
    "Setup aliases using jsconfig.json"
  ];

  return <DayTemplate title="Day 3 – Tasks Completed" tasks={tasks} />;
};

export default Day3;
