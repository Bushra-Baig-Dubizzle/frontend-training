import "./App.css";
import MainLayout from "./layouts/MainLayout";
import { UserProvider } from "./context/UserContext";

function App() {
  console.log("App rendered");

  return (
    <>
      <UserProvider>
        <MainLayout />
      </UserProvider>
    </>
  );
}

export default App;
