import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem("joineazy_user");
      if (!savedUser) return null;

      const parsedUser = JSON.parse(savedUser);
      if (
        !parsedUser ||
        typeof parsedUser.id !== "string" ||
        typeof parsedUser.name !== "string" ||
        !["admin", "student"].includes(parsedUser.role)
      ) {
        localStorage.removeItem("joineazy_user");
        return null;
      }

      return parsedUser;
    } catch {
      localStorage.removeItem("joineazy_user");
      return null;
    }
  });

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem("joineazy_user", JSON.stringify(user));
      } else {
        localStorage.removeItem("joineazy_user");
      }
    } catch (error) {
      console.error("Could not save the signed-in user:", error);
    }
  }, [user]);

  const login = (selectedUser) => {
    setUser(selectedUser);
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}