import React from "react";
import { useFetchUnpaginatedCars } from "../hooks/useCar";
import { useLanguage } from "../context/LanguageContext";
import en from "../translations/en";
import ar from "../translations/ar";
import { Table } from "antd";
import CarRow from "../components/CarRow";

const CarsUnpaginated = () => {
  const { cars, loading, error } = useFetchUnpaginatedCars();
  const { language, setLanguage } = useLanguage();
  const translations = language === "EN" ? en : ar;

  console.log("======>", cars);

  if (loading) {
    return <div>{translations.loading}</div>;
  }

  if (error) {
    return <div>{translations.errorFetchingCarDetails}</div>;
  }

  const columns = [
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Make",
      dataIndex: "make",
      key: "make",
    },
    {
      title: "Price",
      dataIndex: "price",
      key: "price",
    },
  ];

  return (
    <>
      <h2 style={{ marginTop: "10px", color: "black" }}>
        All Cars Ant-D: {cars.length}
      </h2>

      <Table
        columns={columns}
        dataSource={cars}
        rowKey="id"
        pagination={false}
        scroll={{ y: 500 }}
        // virtual
      />

      <h2 style={{ marginTop: "20px", color: "black" }}>
        All Cars with Memo: {cars.length}
      </h2>

      {cars.map((car) => (
        <CarRow key={car.id} car={car} />
      ))}

      {/* {cars.map((car) => (
        <div key={car.id}>
          <h3>{car.name}</h3>
          <p>{car.make}</p>
          <p>{car.price}</p>
        </div>
      ))} */}
    </>
  );
};

export default CarsUnpaginated;
