import "./App.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { Outlet } from "react-router-dom";

function App() {
    console.log("App rendered");

  return (
    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  );
}

export default App;
