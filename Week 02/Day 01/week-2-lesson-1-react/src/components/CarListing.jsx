import React, { useState } from "react";
import CarCard from "./CarCard";
import CarFilter from "./CarFilter";

const CarListing = (props) => {
  const carsData = props.cars;
  const [selectedMake, setSelectedMake] = useState("");
  const [sortOrder, setSortOrder] = useState("");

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
      <div>CarListing</div>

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
    </>
  );
};

export default CarListing;
