// src/layout/Layout.jsx
import React from "react";
import Header from "../Header/Header";
import Footer from "../Foooter/Footer";
import Content from "../app/Content/Content";

const Layout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />

      <main className="flex-1 p-6">
        <Content /> 
      </main>

      <Footer />

    </div>
  );
};

export default Layout;
