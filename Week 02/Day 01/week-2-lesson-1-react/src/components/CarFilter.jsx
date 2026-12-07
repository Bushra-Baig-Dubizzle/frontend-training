import React from "react";

const CarFilter = (props) => {
  const { selectedMake, setSelectedMake } = props;
  return (
    <>
      <label htmlFor="make">Filter by Make:</label>

      <select
        id="make"
        value={selectedMake}
        onChange={(event) => setSelectedMake(event.target.value)}
      >
        <option value="">All Makes</option>
        <option value="Honda">Honda</option>
        <option value="Toyota">Toyota</option>
        <option value="Nora">Nora</option>
      </select>
    </>
  );
};

export default CarFilter;
