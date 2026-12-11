import React from "react";
import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";

const MainLayout = () => {
  return (
    <>
      <Header />
      <div style={{ backgroundColor: "white", padding: "20px" }}>
        <Outlet />
      </div>
      <Footer />
    </>
  );
};

export default MainLayout;
