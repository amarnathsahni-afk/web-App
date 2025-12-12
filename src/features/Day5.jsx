import DayTemplate from "../features/Components/DayTemplate";
import React from "react";


const Day5 = () => {
  const tasks = [
    "Import and use useState hook",
    "Create a counter with + and - buttons",
    "Build a todo app with input and add task",
    "Learn about controlled vs uncontrolled inputs",
    "Use object state with multiple fields",
    "Use array state and update immutably",
    "Add delete functionality to todo list",
    "Update list items using index and map",
    "Use onChange, onClick, onSubmit events",
    "Log state updates in console for debugging"
  ];

  return <DayTemplate title="Day 5 – Tasks Completed" tasks={tasks} />;
};

export default Day5;
