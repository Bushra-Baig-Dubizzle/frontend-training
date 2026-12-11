import { useState } from "react";
import carValidationSchema from "../validations/validation";
import { useFormik } from "formik";
import api from "../utilities/apiClient";
import { useNavigate } from "react-router-dom";

const AddNewCarForm = () => {
  const navigate = useNavigate()
  const handleSubmit = async (values, { resetForm }) => {
    const newCar = {
      name: values.name,
      make: values.make,
      type: values.type,
      price: Number(values.price),
    };

    try {
    const response = await api.post("/cars", newCar);
    alert("Car added successfully!");
    resetForm();
    navigate('/')
  } catch (error) {
    alert(`Error! ${error.response?.data?.error || ''}`);
  }
  };

  const formik = useFormik({
    initialValues: {
      name: "",
      make: "",
      type: "",
      price: "",
    },
    validationSchema: carValidationSchema,

    onSubmit: handleSubmit,
  });

  return (
    <form className="add-car-form" onSubmit={formik.handleSubmit}>
      <h2>Add New Car</h2>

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

      <button type="submit">Add Car</button>
    </form>
  );
};

export default AddNewCarForm;
