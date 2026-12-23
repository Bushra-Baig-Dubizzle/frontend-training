// import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
// import api from "../utilities/apiClient";
import { useUser } from "../context/UserContext";
import { useLanguage } from "../context/LanguageContext";
import en from "../translations/en";
import ar from "../translations/ar";
import { useFetchCarDetail } from "../hooks/useCar";

const CarDetails = () => {
  const { id } = useParams();
  // const [car, setCar] = useState(null);
  // const [loading, setLoading] = useState(true);
  // const [error, setError] = useState(false);

  const { car, loading, error } = useFetchCarDetail(id);

  const navigate = useNavigate();
  const { user } = useUser();
  const canManageCars = user.permissions.includes("manage_cars");
  const { language, setLanguage } = useLanguage();
  const translations = language === "EN" ? en : ar;

  // useEffect(() => {
  //   api
  //     .get(`/cars/${id}`)
  //     .then((response) => {
  //       setCar(response.data);
  //     })
  //     .catch((err) => {
  //       console.error("Error fetching backend car dteails:", err);
  //       setError(true);
  //     })
  //     .finally(() => {
  //       setLoading(false);
  //     });
  // }, []);

  if (loading) {
    return <div>{translations.loading}</div>;
  }

  if (error) {
    return <div>{translations.errorFetchingCarDetails}</div>;
  }

  return (
    <>
      <div style={{ backgroundColor: "white", padding: "20px" }}>
        <div className="car-details-header">
          <div>
            <button className="back-arrow-button" onClick={() => navigate("/")}>
              <span>←</span> {translations.goBack}
            </button>
          </div>
          <div>
            {canManageCars && (
              <button
                className="edit-button"
                onClick={() => navigate(`/cars/${car.id}/edit`)}
              >
                <span>
                  <svg
                    xmlns="http://w3.org"
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
                    <path d="m15 5 4 4" />
                  </svg>
                </span>
                {translations.editCar}
              </button>
            )}
          </div>
        </div>

        <div
          style={{
            backgroundColor: "white",
            marginTop: "20px",
            padding: "20px",
            borderRadius: "8px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          }}
        >
          <div
            style={{
              color: "black",
              fontSize: "20px",
              fontWeight: "bold",
              marginBottom: "10px",
            }}
          >
            {translations.carDetailsFor} {user.name}
          </div>

          <div>
            {translations.carName}: {car.name}
          </div>
          <div>
            {translations.carMake}: {car.make}
          </div>
          <div>
            {translations.carType}: {car.type || "N/A"}
          </div>
          <div>
            {translations.carPrice}: {car.price}
          </div>
        </div>
      </div>
    </>
  );
};

export default CarDetails;
