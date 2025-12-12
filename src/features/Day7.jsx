import React from "react";
import DayTemplate from "../features/Components/DayTemplate";

const Day7 = () => {
  const tasks = [
    "Create a parent-child-grandchild hierarchy",
    "Pass props from top to deeply nested child",
    "Identify problem of prop drilling",
    "Create layout components using children prop",
    "Refactor UI into Header, Footer, Layout",
    "Make reusable Card component with title and desc",
    "Organize component folder structure",
    "Document props in each component file",
    "Plan basic design system and component types",
    "Practice passing functions as props"
  ];

  return <DayTemplate title="Day 7 – Tasks Completed" tasks={tasks} />;
};

export default Day7;
