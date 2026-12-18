import React from "react";
import { useFetchUnpaginatedCars } from "../hooks/useCar";
import { useLanguage } from "../context/LanguageContext";
import en from "../translations/en";
import ar from "../translations/ar";

const CarsUnpaginated = () => {
  const { cars, loading, error } = useFetchUnpaginatedCars();
  const { language, setLanguage } = useLanguage();
  const translations = language === "EN" ? en : ar;

  console.log("======>", cars);

  if (loading) {
    return <div>{translations.loading}</div>;
  }

  if (error) {
    return <div>{translations.errorFetchingCarDetails}</div>;
  }

  return (
    <>
      <h1>All Cars: {cars.length}</h1>

      {cars.map((car) => (
        <div key={car.id}>
          <h3>{car.name}</h3>
          <p>{car.make}</p>
          <p>{car.price}</p>
        </div>
      ))}
    </>
  );
};

export default CarsUnpaginated;
