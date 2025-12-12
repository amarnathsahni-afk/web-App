import React from "react";
import DayTemplate from "../features/Components/DayTemplate";

const Day9 = () => {
  const tasks = [
    "Use axios to call a mock API",
    "Display user list from API response",
    "Add loading spinner and error message",
    "Create form to add data via POST request",
    "Submit form and show success alert",
    "Update data using PUT/PATCH request",
    "Delete data using DELETE request",
    "Create reusable API function module",
    "Wrap API calls in try-catch block",
    "Test response with status codes"
  ];

  return <DayTemplate title="Day 9 – API Integration Completed" tasks={tasks} />;
};

export default Day9;
