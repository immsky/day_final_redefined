import { useState, useEffect } from "react";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";

export default function App() {
  const [auth, setAuth] = useState(!!localStorage.getItem("token"));
  const [dark, setDark] = useState(
    localStorage.getItem("dark") === "true"
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("dark", dark);
  }, [dark]);

  const logout = () => {
    localStorage.removeItem("token");
    setAuth(false);
  };

  return auth ? (
    <Dashboard onLogout={logout} dark={dark} setDark={setDark} />
  ) : (
    <Login onLogin={() => setAuth(true)} />
  );
}
