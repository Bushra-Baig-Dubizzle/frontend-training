import React from "react";
import CarCard from "./CarCard";

const CarListing = (props) => {
    const carsData = props.cars;
  return (
    <>
      <div>CarListing</div>

      <div className="car-listings">
        {carsData.map((car) => (
          <CarCard key={car.id} car={car} />
        ))}
      </div>
    </>
  );
};

export default CarListing;
