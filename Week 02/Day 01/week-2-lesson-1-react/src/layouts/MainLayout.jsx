import React from "react";
import { Outlet } from "react-router-dom";
import { ConfigProvider } from "antd";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useLanguage } from "../context/LanguageContext";

const MainLayout = () => {
  const { language } = useLanguage();

  return (
    <ConfigProvider direction={language === "AR" ? "rtl" : "ltr"}>
      <Header />
      <div style={{ backgroundColor: "white", padding: "20px" }}>
        <Outlet />
      </div>
      <Footer />
    </ConfigProvider>
  );
};

export default MainLayout;
