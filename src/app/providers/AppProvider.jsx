import React from "react";
import { BrowserRouter } from "react-router-dom";
import AppRouters from "../router/AppRouters";

const AppProvider = () => {
  return (
    <BrowserRouter>
      <AppRouters />
    </BrowserRouter>
  );
};

export default AppProvider;
