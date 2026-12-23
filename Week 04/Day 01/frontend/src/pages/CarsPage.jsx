import CarCard from "../components/CarCard";
import useCars from "../hooks/useCars";

const CarsPage = () => {
  const { cars, loading, error } = useCars();

  console.log(import.meta.env);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error happened</p>;

  return (
    <main>
      <h4>Meta: {JSON.stringify(import.meta.env)}</h4>
      <h1>Cars</h1>
      {cars.map((car) => (
        <CarCard key={car.id} car={car} />
      ))}
    </main>
  );
};

export default CarsPage;
