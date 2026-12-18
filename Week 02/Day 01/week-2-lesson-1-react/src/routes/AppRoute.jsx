import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import CarListing from "../pages/CarListing";
import AddNewCarForm from "../pages/AddNewCarForm";
import CarDetails from "../pages/CarDetails";
import EditCarForm from "../pages/EditCarForm";
import Login from "../pages/Login";
import ProtectedRoute from "./ProtectedRoute";
import App from "../App";
import CarsUnpaginated from "../pages/CarsUnpaginated";

function AppRoutes() {
  console.log("AppRoutes rendered");
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />}>
          <Route path="login" element={<Login />} />

          <Route element={<ProtectedRoute />}>
            <Route index element={<Navigate to="/cars" replace />} />
            <Route path="cars" element={<CarListing />} />
            <Route path="cars/:id" element={<CarDetails />} />
            <Route path="/cars/new" element={<AddNewCarForm />} />
            <Route path="/cars/:id/edit" element={<EditCarForm />} />
            <Route path="/cars/unpaginated" element={<CarsUnpaginated />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;
