import React from "react";
import { useParams } from "react-router-dom";

const CarDetails = () => {
  const { id } = useParams().id;
  return (
    <div>
      CarDetails
      Car ID: {id}
    </div>
  );
};

export default CarDetails;
