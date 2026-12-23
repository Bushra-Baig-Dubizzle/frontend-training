import { useEffect, useState } from "react";
import { getCars } from "../services/carService";

const useCars = () => {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getCars()
      .then(setCars)
      .catch(setError)
      .finally(() => setLoading(false));
  }, []);

  return { cars, loading, error };
};

export default useCars;
