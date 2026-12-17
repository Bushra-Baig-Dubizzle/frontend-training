import { createContext, useContext, useState } from "react";
import { getSession } from "../utilities/session";

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(getSession()?.user || null);

  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => useContext(UserContext);