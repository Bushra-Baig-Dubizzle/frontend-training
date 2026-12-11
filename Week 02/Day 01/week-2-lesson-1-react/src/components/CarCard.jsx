import React, { useState } from "react";

const CarCard = (props) => {
  const [isFavourite, setIsFavourite] = useState(false);
  const car = props.car;
  const isBackend = props.isBackend;

  console.log("CarCard rendered:", car.name);
  return (
    <>
      <div className="card" tabIndex="0">
        <img src={car.image} alt={car.alt} />

        <div className="card-content">
          <h3>{car.name}</h3>
          <p>Type: {car.type}</p>
          <p>Price: PKR {car.price.toLocaleString()}</p>


          {/* <button
            type="button"
            className={`favourite-btn ${isFavourite ? "active" : ""}`}
            onClick={() => setIsFavourite(!isFavourite)}
          >
            {isFavourite ? "Remove me - Favourite" : "Favourite Me"}
          </button> */}

          {isBackend ? (
            <button type="button">View Car</button>
          ) : (
            <button
              type="button"
              className={`favourite-btn ${isFavourite ? "active" : ""}`}
              onClick={() => setIsFavourite(!isFavourite)}
            >
              {isFavourite ? "Remove me - Favourite" : "Favourite Me"} 
            </button>
          )}
        </div>
      </div>
    </>
  );
};

export default CarCard;
