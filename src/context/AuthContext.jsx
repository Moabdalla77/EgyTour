import { createContext, useEffect, useState } from "react";
import { readStorage, removeStorage, writeStorage } from "../utils/storage";

const AUTH_STORAGE_KEY = "egytour.auth";

export const AuthContext = createContext(null);

function buildUser(credentials) {
  const trimmedEmail = credentials.email.trim().toLowerCase();
  const fallbackName = trimmedEmail.split("@")[0] || "Traveler";

  return {
    id: trimmedEmail,
    name: credentials.name?.trim() || fallbackName,
    email: trimmedEmail
  };
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => readStorage(AUTH_STORAGE_KEY, null));

  useEffect(() => {
    if (user) {
      writeStorage(AUTH_STORAGE_KEY, user);
      return;
    }

    removeStorage(AUTH_STORAGE_KEY);
  }, [user]);

  function login(credentials) {
    if (!credentials.email?.trim()) {
      return { success: false, message: "Email is required." };
    }

    if (!credentials.password?.trim()) {
      return { success: false, message: "Password is required." };
    }

    if (credentials.password.trim().length < 6) {
      return { success: false, message: "Password must be at least 6 characters." };
    }

    const nextUser = buildUser(credentials);
    setUser(nextUser);
    return { success: true, message: `Welcome back, ${nextUser.name}.` };
  }

  function logout() {
    setUser(null);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        login,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
