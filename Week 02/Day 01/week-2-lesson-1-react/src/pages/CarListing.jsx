import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import CarCard from "../components/CarCard";
import CarFilter from "../components/CarFilter";
import cars from "../utilities/data_dummy";
import {
  fetchCars,
  selectCars,
  setPage,
  setSelectedMake,
  setSortOrder,
} from "../store/carsSlice";

const CARS_PER_PAGE = 3;

// Filter by make, then sort by price
const filterAndSort = (carsList, selectedMake, sortOrder) => {
  const filteredCars = selectedMake
    ? carsList.filter((car) => car.make === selectedMake)
    : carsList;

  return [...filteredCars].sort((a, b) =>
    sortOrder === "low"
      ? a.price - b.price
      : sortOrder === "high"
        ? b.price - a.price
        : 0,
  );
};

const CarListing = () => {
  console.log("CarListing rendered");
  const dispatch = useDispatch();

  // Read everything from the Redux store
  const { list, loading, error, selectedMake, sortOrder, page } =
    useSelector(selectCars);

  // Fetch cars when component loads
  useEffect(() => {
    dispatch(fetchCars());
  }, [dispatch]);

  const staticCars = filterAndSort(cars, selectedMake, sortOrder);
  const backendCars = filterAndSort(list, selectedMake, sortOrder);

  // Pagination: only show the cars of the current page
  const totalPages = Math.ceil(backendCars.length / CARS_PER_PAGE);
  const start = (page - 1) * CARS_PER_PAGE;
  const carsOnPage = backendCars.slice(start, start + CARS_PER_PAGE);

  return (
    <>
      <div>
        <h2 style={{ color: "black" }}> CarListing FE static</h2>
      </div>

      <CarFilter
        selectedMake={selectedMake}
        setSelectedMake={(make) => dispatch(setSelectedMake(make))}
        sortOrder={sortOrder}
        setSortOrder={(order) => dispatch(setSortOrder(order))}
      />
      <div className="car-listings">
        {staticCars.map((car) => (
          <CarCard key={car.id} car={car} isBackend={false} />
        ))}
      </div>

      {/* Backend Cars */}
      <div style={{ marginTop: "50px" }}>
        <h2 style={{ color: "black" }}>Cars From BE</h2>

        {/* State 01 ALoding */}
        {loading && <p>LoÍading cars from backend...</p>}

        {/* State 02 Error */}
        {error && <p>Could not fetch cars from backend.</p>}

        {/* State 3 Empty */}
        {!loading && !error && backendCars.length === 0 && (
          <p>No cars found in backend.</p>
        )}

        {/* State 4 Success */}
        {!loading && !error && (
          <div className="car-listings">
            {carsOnPage.map((car) => (
              <CarCard key={car.id} car={car} isBackend={true} />
            ))}
          </div>
        )}

        {/* Pagination */}
        {!loading && !error && totalPages > 1 && (
          <div style={{ color: "black", marginTop: "20px" }}>
            <button
              type="button"
              disabled={page === 1}
              onClick={() => dispatch(setPage(page - 1))}
            >
              Previous
            </button>
            <span style={{ margin: "0 10px" }}>
              Page {page} of {totalPages}
            </span>
            <button
              type="button"
              disabled={page === totalPages}
              onClick={() => dispatch(setPage(page + 1))}
            >
              Next
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default CarListing;
