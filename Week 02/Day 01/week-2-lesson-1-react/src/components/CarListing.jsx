import React, { useState, useEffect } from "react";
import CarCard from "./CarCard";
import CarFilter from "./CarFilter";
import api from "../utilities/apiClient";

const CarListing = (props) => {
  const carsData = props.cars;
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
      .catch(() => {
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
      <div>CarListing FE static</div>

      <CarFilter
        selectedMake={selectedMake}
        setSelectedMake={setSelectedMake}
        sortOrder={sortOrder}
        setSortOrder={setSortOrder}
      />
      <div className="car-listings">
        {sortedCars.map((car) => (
          <CarCard key={car.id} car={car} />
        ))}
      </div>

      {/* Backend Cars */}
      <div style={{ marginTop: "50px" }}>
        <h2>Cars From BE</h2>

        {/* State 01 ALoding */}
        {loading && <p>Loading cars from backend...</p>}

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
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default CarListing;
