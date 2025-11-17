import { createContext, useState, useContext, useEffect } from "react";
import type { ReactNode } from "react";


interface AuthContextType {
  logeado: boolean;
  setLogeado: (value: boolean) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [logeado, setLogeado] = useState<boolean>(!!localStorage.getItem("token"));

  useEffect(() => {
    const token = localStorage.getItem("token");
    setLogeado(!!token);
  }, []);

  return (
    <AuthContext.Provider value={{ logeado, setLogeado }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth debe usarse dentro de <AuthProvider>");
  return context;
};
