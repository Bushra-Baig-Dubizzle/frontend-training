import { Navigate, Route, Routes } from "react-router-dom";
import CarsPage from "../pages/CarsPage";

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Navigate to="/cars" />} />
    <Route path="/cars" element={<CarsPage />} />
  </Routes>
);

export default AppRoutes;
