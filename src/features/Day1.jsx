import React from "react";
import DayTemplate from "../features/Components/DayTemplate";

const Day1 = () => {
  const tasks = [
    "Install the latest version of Node.js from the official site",
    "Verify node -v and npm -v in terminal",
    "Install Yarn globally via npm i -g yarn",
    "Create basic React project folder manually",
    "Initialize the project using npm init -y",
    "Install sample dependencies like react, react-dom",
    "Create a sample index.html and index.js manually",
    "Explore the structure of package.json",
    "Install VSCode and extensions: Prettier, ESLint, GitLens",
    "Configure formatting and linting rules in VSCode"
  ];

  return <DayTemplate title="Day 1 – Tasks Completed" tasks={tasks} />;
};

export default Day1;
