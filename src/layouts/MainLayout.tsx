import { Outlet } from "react-router-dom";
import { NavAside } from "../components/UI";

export default function MainLayout() {
  return (
    <>
      <NavAside />
      <Outlet />
    </>
  )
}

