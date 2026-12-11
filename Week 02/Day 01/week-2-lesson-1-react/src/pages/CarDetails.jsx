import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import api from "../utilities/apiClient";

const CarDetails = () => {
  const { id } = useParams();
  const [car, setCar] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(false);
  useEffect(() => {
    api
      .get(`/cars/${id}`)
      .then((response) => {
        setCar(response.data);
      })
      .catch((err) => {
        console.error("Error fetching backend car dteails:", err);
        setError(true);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error fetching car details.</div>;
  }

  return (
    <>
      <div>CarDetails Car ID: {id}</div>
      <div>Car Name: {car.name}</div>
      <div>Car Make: {car.make}</div>
      <data>Car Price: {car.price}</data>
    </>
  );
};

export default CarDetails;
