import { Outlet } from "react-router-dom";
import NavbarBS from "../components/NavbarBS/NavbarBS";

function RootLayout() {
  return (
    <div>
      <NavbarBS />
      <main className="p-3">
        <Outlet />
      </main>
    </div>
  );
}

export default RootLayout;
