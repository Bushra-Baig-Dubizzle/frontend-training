import { useState } from "react";

const AddNewCarForm = (props) => {
  const [name, setName] = useState("");
  const [make, setMake] = useState("");
  const [type, setType] = useState("");
  const [price, setPrice] = useState("");

  const addCar = (e) => {
    e.preventDefault();

    if (!name || !make || !type || !price) {
      alert("Fill all fields");
      return;
    }

    if (price <= 0) {
      alert("Enter a valid price");
      return;
    }

    const newCar = {
      id: Time.zone.now(),
      name: name,
      make: make,
      type: type,
      price: Number(price),
      image: "/images.jpeg",
      alt: name,
    };

    props.setCars([...props.cars, newCar]);

    setName("");
    setMake("");
    setType("");
    setPrice("");
  };

  return (
    <form className="add-car-form" onSubmit={addCar}>
      <h2>Add New Car</h2>

      <input
        placeholder="Car Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        placeholder="Manufacturer"
        value={make}
        onChange={(e) => setMake(e.target.value)}
      />

      <input
        placeholder="Car Type"
        value={type}
        onChange={(e) => setType(e.target.value)}
      />

      <input
        type="number"
        placeholder="Price (PKR)"
        value={price}
        style={{ color  : "black" }}
        onChange={(e) => setPrice(e.target.value)}
      />

      <button type="submit">Add Car</button>
    </form>
  );
};

export default AddNewCarForm;
