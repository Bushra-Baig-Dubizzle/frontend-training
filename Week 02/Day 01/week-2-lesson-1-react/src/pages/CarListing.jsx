import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Button, Table } from "antd";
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
  const navigate = useNavigate();

  // Read everything from the Redux store
  const { list, total, loading, error, selectedMake, sortOrder, page } =
    useSelector(selectCars);

  useEffect(() => {
    dispatch(
      fetchCars({
        page: page,
        per_page: CARS_PER_PAGE,
        sort: sortOrder,
        make: selectedMake,
      }),
    );
  }, [dispatch, page, sortOrder, selectedMake]);

  const staticCars = filterAndSort(cars, selectedMake, sortOrder);

  let priceSort = null;
  if (sortOrder === "low") priceSort = "ascend";
  if (sortOrder === "high") priceSort = "descend";

  const columns = [
    { title: "Name", dataIndex: "name" },
    { title: "Make", dataIndex: "make" },
    { title: "Type", dataIndex: "type", render: (type) => type || "N/A" },
    {
      title: "Price (PKR)",
      dataIndex: "price",
      sorter: true,
      sortOrder: priceSort,
      render: (price) => price.toLocaleString(),
    },
    {
      title: "Action",
      key: "action",
      render: (_, car) => (
        <Button onClick={() => navigate(`/cars/${car.id}`)}>View Car</Button>
      ),
    },
  ];

  const handleTableChange = (pagination, filters, sorter, extra) => {
    if (extra.action === "paginate") {
      dispatch(setPage(pagination.current));
      return;
    }

    let newSort = "";
    if (sorter.order === "ascend") newSort = "low";
    if (sorter.order === "descend") newSort = "high";
    dispatch(setSortOrder(newSort)); // this also goes back to page 1
  };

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

        {error ? (
          <p>Could not fetch cars from backend.</p>
        ) : (
          <Table
            rowKey="id"
            columns={columns}
            dataSource={list}
            loading={loading}
            onChange={handleTableChange}
            pagination={{
              current: page,
              pageSize: CARS_PER_PAGE,
              total: total,
            }}
          />
        )}
      </div>
    </>
  );
};

export default CarListing;
