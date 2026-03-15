import React, { createContext, useContext, useState, useEffect } from "react";
import { jwtDecode } from "jwt-decode";

interface JwtPayload {
  id: string;
  email: string;
  exp: number;
}

interface User {
  id: string;
  name: string;
  email: string;
  initials: string;
}

interface AuthContextType {
  user: User | null;
  login: (token: string, user: { id: string; name: string; email: string }) => void;
  logout: () => void;
  isLoggedIn: boolean;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  login: () => {},
  logout: () => {},
  isLoggedIn: false,
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("wsm_token");
    const storedUser = localStorage.getItem("wsm_user");

    if (token && storedUser) {
      try {
        const decoded = jwtDecode<JwtPayload>(token);
        if (decoded.exp * 1000 < Date.now()) {
          logout();
        } else {
          const parsedUser = JSON.parse(storedUser);
          const initials = parsedUser.name
            .split(" ")
            .map((n: string) => n[0])
            .join("")
            .toUpperCase()
            .slice(0, 2);
          setUser({ ...parsedUser, initials });
        }
      } catch (err) {
        logout();
      }
    }
  }, []);

  const login = (token: string, userData: { id: string; name: string; email: string }) => {
    localStorage.setItem("wsm_token", token);
    localStorage.setItem("wsm_user", JSON.stringify(userData));
    const initials = userData.name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
    setUser({ ...userData, initials });
  };

  const logout = () => {
    localStorage.removeItem("wsm_token");
    localStorage.removeItem("wsm_user");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoggedIn: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
