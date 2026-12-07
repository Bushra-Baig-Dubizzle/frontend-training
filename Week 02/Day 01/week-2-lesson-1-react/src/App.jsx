import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import cars from "./utilities/data_dummy";
import CarListing from "./components/CarListing";

function App() {
  const carsData = cars;
  return (
    <>
      <Header />
      <CarListing cars={carsData} />
      <Footer />
    </>
  );
}

export default App;
