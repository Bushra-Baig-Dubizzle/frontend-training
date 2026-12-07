import React, { useState } from "react";
import CarCard from "./CarCard";
import CarFilter from "./CarFilter";

const CarListing = (props) => {
  const carsData = props.cars;
  const [selectedMake, setSelectedMake] = useState("");

  const filteredCars = selectedMake
    ? carsData.filter((car) => car.make === selectedMake)
    : carsData;
  return (
    <>
      <div>CarListing</div>

      <CarFilter
        selectedMake={selectedMake}
        setSelectedMake={setSelectedMake}
      />
      <div className="car-listings">
        {filteredCars.map((car) => (
          <CarCard key={car.id} car={car} />
        ))}
      </div>
    </>
  );
};

export default CarListing;
