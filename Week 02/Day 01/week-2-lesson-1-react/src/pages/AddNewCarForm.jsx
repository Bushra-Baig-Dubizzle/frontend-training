import { useState } from "react";
import carValidationSchema from "../validations/validation";
import { useFormik } from "formik";

const AddNewCarForm = (props) => {
  const handleSubmit = (values, { resetForm }) => {
    const newCar = {
      name: values.name,
      make: values.make,
      type: values.type,
      price: Number(values.price),
    };

    console.log("New Car:", newCar);
    // props.setCars([...props.cars, newCar]);

    resetForm();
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
