import { Navigate, Outlet } from "react-router";
import { obterToken } from "../services/auth";

// só mostra as telas do admin para quem fez login
export function RotaProtegida() {
  return obterToken() ? <Outlet /> : <Navigate to="/login" replace />;
}
