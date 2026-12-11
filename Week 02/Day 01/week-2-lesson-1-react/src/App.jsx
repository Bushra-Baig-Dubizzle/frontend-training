import "./App.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { Outlet } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";

function App() {
    console.log("App rendered");

  return (
    <>
      <MainLayout/>
    </>
  );
}

export default App;
