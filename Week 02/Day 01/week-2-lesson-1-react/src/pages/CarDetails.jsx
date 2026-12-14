import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../utilities/apiClient";
import { useUser } from "../context/UserContext";

const CarDetails = () => {
  const { id } = useParams();
  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const navigate = useNavigate();
  const user = useUser()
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
      <div style={{ backgroundColor: "white", padding: "20px" }}>
        <div className="car-details-header">
          <div>
            <button className="back-arrow-button" onClick={() => navigate('/')}>
              <span>←</span> Go Back
            </button>
          </div>
          <div>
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
              Edit Car
            </button>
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
            Car Details for {user.name}
          </div>

          <div>Car Name: {car.name}</div>
          <div>Car Make: {car.make}</div>
          <div>Car Price: {car.price}</div>
        </div>
      </div>
    </>
  );
};

export default CarDetails;
