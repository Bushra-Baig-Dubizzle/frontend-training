import React, { useState, useEffect } from "react";
import CarCard from "../components/CarCard";
import CarFilter from "../components/CarFilter";
import api from "../utilities/apiClient";
import cars from "../utilities/data_dummy";

const CarListing = () => {
  console.log("CarListing rendered");
  const carsData = cars;
  const [selectedMake, setSelectedMake] = useState("");
  const [sortOrder, setSortOrder] = useState("");
  const [backendCarsData, setBackendCarsData] = useState([]);

  // API states
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  // Fetch cars when component loads
  useEffect(() => {
    api
      .get("/cars")
      .then((response) => {
        setBackendCarsData(response.data);
      })
      .catch((err) => {
        console.error("Error fetching backend cars:", err);
        setError(true);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const filteredCars = selectedMake
    ? carsData.filter((car) => car.make === selectedMake)
    : carsData;

  const sortedCars = [...filteredCars].sort((a, b) =>
    sortOrder === "low"
      ? a.price - b.price
      : sortOrder === "high"
        ? b.price - a.price
        : 0,
  );

  return (
    <>
      <div>
        <h2 style={{ color: "black" }}> CarListing FE static</h2>
      </div>

      <CarFilter
        selectedMake={selectedMake}
        setSelectedMake={setSelectedMake}
        sortOrder={sortOrder}
        setSortOrder={setSortOrder}
      />
      <div className="car-listings">
        {sortedCars.map((car) => (
          <CarCard key={car.id} car={car} isBackend={false} />
        ))}
      </div>

      {/* Backend Cars */}
      <div style={{ marginTop: "50px" }}>
        <h2 style={{ color: "black" }}>Cars From BE</h2>

        {/* State 01 ALoding */}
        {loading && <p>LoÍading cars from backend...</p>}

        {/* State 02 Error */}
        {error && <p>Could not fetch cars from backend.</p>}

        {/* State 3 Empty */}
        {!loading && !error && backendCarsData.length === 0 && (
          <p>No cars found in backend.</p>
        )}

        {/* State 4 Success */}
        {!loading && !error && (
          <div className="car-listings">
            {backendCarsData.map((car) => (
              <CarCard key={car.id} car={car} isBackend={true} />
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default CarListing;
