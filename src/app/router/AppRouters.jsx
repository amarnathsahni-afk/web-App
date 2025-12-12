import React from "react";
import { Routes, Route } from "react-router-dom";

import Day1 from "../../features/Day1";
import Day2 from "../../features/Day2";
import SidebarLayout from "./SidebarLayout";
import Day3 from "../../features/Day3";
import Day5 from "../../features/Day5";
import Day6 from "../../features/day6";
import Day7 from "../../features/Day7";
import Day8 from "../../features/Day8";
import Day9 from "../../features/day9";
import Day4 from "../../features/Day4";
import Layout from "../../features/Components/Laypout/Layout";

const AppRouters = () => {
  return (
    <Routes>
      <Route path="/" element={<SidebarLayout />}>
        
        {/* Child routes (NO SLASHES) */}
        <Route path="day1" element={<Day1 />} />
        <Route path="day2" element={<Day2 />} />
        <Route path="day3" element={<Day3 />} />
        <Route path="day4" element={<Day4 />} />
        <Route path="day5" element={<Day5 />} />
        <Route path="day6" element={<Day6 />} />
        <Route path="day7" element={<Day7 />} />
        <Route path="day8" element={<Day8/>} />
        <Route path="day9" element={<Day9 />} />

        <Route path="layout" element={<Layout />} />

      </Route>
    </Routes>
  );
};

export default AppRouters;
