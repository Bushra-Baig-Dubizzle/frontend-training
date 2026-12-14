import { useEffect, useState } from "react";
import api from "../utilities/apiClient";

const useFetchCarDetail = (id) => {
  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    api
      .get(`/cars/${id}`)
      .then((response) => {
        setCar(response.data);
      })
      .catch((err) => {
        console.error(err);
        setError(true);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  return { car, loading, error };
};

export { useFetchCarDetail };
