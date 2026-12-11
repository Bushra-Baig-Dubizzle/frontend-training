import { useFormik } from "formik";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import carValidationSchema from "../validations/validation";
import api from "../utilities/apiClient";

const EditCarForm = () => {
  const { id } = useParams();
  const [car, setCar] = useState(null);
  const [errorCar, setErrorCar] = useState(null);
  const [loadingCar, setLoadingCar] = useState(true);

  // 1. Fetch car details
  const getCarDetails = async () => {
    try {
      const response = await api.get(`/cars/${id}`);
      setCar(response.data);
    } catch (error) {
      setErrorCar(error);
      console.error("Error fetching car:", error);
    } finally {
      setLoadingCar(false);
    }
  };

  useEffect(() => {
    getCarDetails();
  }, [id]);

  const handleSubmit = async (values) => {
    const updatedCar = {
      name: values.name,
      make: values.make,
      type: values.type,
      price: Number(values.price),
    };

    try {
      const response = await api.put(`/cars/${id}`, updatedCar);
      alert("Car updated successfully!");
    } catch (error) {
      alert(`Error! ${error.response?.data?.error || ""}`);
    }
  };

  const formik = useFormik({
    initialValues: {
      name: car?.name || "",
      make: car?.make || "",
      type: car?.type || "",
      price: car?.price || "",
    },
    validationSchema: carValidationSchema,
    onSubmit: handleSubmit,
    enableReinitialize: true
  });

  if (errorCar) {
    return <p>Error fetching car details: {errorCar.message}</p>;
  }
  // Wait until car details are fetched
  if (loadingCar) {
    return <p>Loading car details...</p>;
  }
  return (
    <form className="add-car-form" onSubmit={formik.handleSubmit}>
      <h2>Update Car: No. {id}</h2>

      <input
        name="name"
        placeholder="Car Name"
        value={formik.values.name}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
      />
      {formik.touched.name && formik.errors.name && <p>{formik.errors.name}</p>}

      <input
        name="make"
        placeholder="Manufacturer"
        value={formik.values.make}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
      />

      {formik.touched.make && formik.errors.make && <p>{formik.errors.make}</p>}

      <input
        name="type"
        placeholder="Car Type"
        value={formik.values.type}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
      />

      {formik.touched.type && formik.errors.type && <p>{formik.errors.type}</p>}

      <input
        type="number"
        name="price"
        placeholder="Price (PKR)"
        value={formik.values.price}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        style={{ color: "black" }}
      />

      {formik.touched.price && formik.errors.price && (
        <p>{formik.errors.price}</p>
      )}

      <button type="submit">Update Car</button>
    </form>
  );
};

export default EditCarForm;
