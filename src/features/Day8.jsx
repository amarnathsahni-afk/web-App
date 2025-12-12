import React from "react";
import DayTemplate from "../features/Components/DayTemplate";

const Day8 = () => {
  const tasks = [
    "Learn React Router basics",
    "Setup BrowserRouter in main file",
    "Create Routes and Route components",
    "Use Outlet for nested routing",
    "Navigate between pages using Link",
    "Use useParams to read route params",
    "Create dynamic pages using URL parameters",
    "Implement protected routes concept",
    "Understand index routes",
    "Handle 404 Not Found pages"
  ];

  return <DayTemplate title="Day 8 – Routing Completed" tasks={tasks} />;
};

export default Day8;
