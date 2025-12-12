import React from "react";
import DayTemplate from "../features/Components/DayTemplate";

const Day6 = () => {
  const tasks = [
    "Learn useEffect and how to run it on mount",
    "Add dependency array to control re-runs",
    "Fetch data from public API using fetch()",
    "Display data using list and handle loading",
    "Handle try/catch inside async function",
    "Use useRef to access input DOM node",
    "Learn useReducer for counter state",
    "Compare useState vs useReducer",
    "Combine useEffect and useState together",
    "Create a custom hook (e.g., useLocalStorage)"
  ];

  return <DayTemplate title="Day 6 – Tasks Completed" tasks={tasks} />;
};

export default Day6;
