import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const CarCard = (props) => {
  const [isFavourite, setIsFavourite] = useState(false);
  const navigate = useNavigate();
  const car = props.car;
  const isBackend = props.isBackend;

  console.log("CarCard rendered:", car.name);

  const navigateToDetails = (id) => {
    return () => {
      navigate(`/cars/${id}`);
    };
  };
  return (
    <>
      <div className="card" tabIndex="0">
        <img src={car.image} alt={car.alt} />

        <div className="card-content">
          <h3>{car.name}</h3>
          <p>Type: {car.type || "N/A"}</p>
           <p>Make: {car.make || "N/A"}</p>
          <p>Price: PKR {car.price.toLocaleString()}</p>

          {isBackend ? (
            <button onClick={navigateToDetails(car.id)} type="button">
              View Car
            </button>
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
