import React from "react";

const CarCard = (props) => {
  const car = props.car;
  console.log("CarCard rendered:", car.name);
//   const [isFavourite, setIsFavourite] = useState(false);
  return (
    <>
      <div className="card" tabIndex="0">
        <img src={car.image} alt={car.alt} />

        <div className="card-content">
          <h3>{car.name}</h3>
          <p>Type: {car.type}</p>

          {/* <button type="button" className="favourite-btn">
            Favourite
          </button> this is for day 04 */}
        </div>
      </div>
    </>
  );
};

export default CarCard;
