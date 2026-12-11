import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import CarListing from "../pages/CarListing";
import AddNewCarForm from "../pages/AddNewCarForm";
import CarDetails from "../pages/CarDetails";
// import EditCarForm from "../pages/EditCarForm";
import App from "../App";

function AppRoutes() {
  console.log("AppRoutes rendered");
  return (
    <BrowserRouter>
      {/* <Routes>
        <Route path="/cars" element={<CarListing />} />
        <Route path="/cars/new" element={<AddNewCarForm />} />
        <Route path="/cars/:id" element={<CarDetails />} />
         <Route path="/cars/:id/edit" element={<EditCarForm />} />
      </Routes> */}

      <Routes>
        <Route path="/" element={<App />}>
          <Route index element={<Navigate to="/cars" replace />} />
          <Route path="cars" element={<CarListing />} />
          <Route path="cars/:id" element={<CarDetails />} />
           <Route path="/cars/new" element={<AddNewCarForm />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;
