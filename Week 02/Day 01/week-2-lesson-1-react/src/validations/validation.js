import * as Yup from "yup";

const carValidationSchema = Yup.object({
  name: Yup.string()
    .required("Car name is required")
    .max(50, "Car name must be at most 50 characters")
    .min(5, "Car name must be at least 2 characters"),

  make: Yup.string().required("Manufacturer is required"),

  type: Yup.string().required("Car type is required"),
  price: Yup.number()
    .positive("Price must be greater than 0")
    .required("Price is required"),
});

export default carValidationSchema;
