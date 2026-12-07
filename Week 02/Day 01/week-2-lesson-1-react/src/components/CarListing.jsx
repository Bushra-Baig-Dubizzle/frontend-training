import React, { useState } from "react";
import CarCard from "./CarCard";

const CarListing = (props) => {
  const carsData = props.cars;
  const [selectedMake, setSelectedMake] = useState("");

  const filteredCars = selectedMake
    ? carsData.filter((car) => car.make === selectedMake)
    : carsData;
  return (
    <>
      <div>CarListing</div>
      <label htmlFor="make">Filter by Make:</label>

      <select
        id="make"
        value={selectedMake}
        onChange={(event) => setSelectedMake(event.target.value)}
      >
        <option value="">All Makes</option>
        <option value="Honda">Honda</option>
        <option value="Toyota">Toyota</option>
        <option value="Nora">Nora</option>
      </select>

      <div className="car-listings">
        {filteredCars.map((car) => (
          <CarCard key={car.id} car={car} />
        ))}
      </div>
    </>
  );
};

export default CarListing;
