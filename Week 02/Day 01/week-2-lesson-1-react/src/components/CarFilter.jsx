import React from "react";

const CarFilter = (props) => {
  const { selectedMake, setSelectedMake, sortOrder, setSortOrder } = props;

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

      <label htmlFor="sort">Sort by Price:</label>

      <select
        id="sort"
        value={sortOrder}
        onChange={(e) => setSortOrder(e.target.value)}
      >
        <option value="">Default</option>
        <option value="high">High to Low</option>
        <option value="low">Low to High</option>
      </select>
    </>
  );
};

export default CarFilter;
