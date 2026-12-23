

import React from 'react'

const CarCard = ({ car }) => (
  <div>
    <h3>{car.name}</h3>
    <p>
      {car.make} | PKR {car.price}
    </p>
  </div>
);

export default CarCard;
