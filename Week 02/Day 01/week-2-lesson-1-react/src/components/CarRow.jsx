
import React from "react";

const CarRow = React.memo(({ car }) => {
  console.log("CarRow rendered:", car.name);

  return (
    <div>
      <h3>{car.name}</h3>
      <p>{car.make}</p>
      <p>{car.price}</p>
    </div>
  );
});

export default CarRow;
