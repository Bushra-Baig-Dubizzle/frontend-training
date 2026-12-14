import "./App.css";
import MainLayout from "./layouts/MainLayout";
import { UserProvider } from "./context/UserContext";
import { LanguageProvider } from "./context/LanguageContext";

function App() {
  console.log("App rendered");

  return (
    <>
      <LanguageProvider>
        <UserProvider>
          <MainLayout />
        </UserProvider>
      </LanguageProvider>
    </>
  );
}

export default App;
