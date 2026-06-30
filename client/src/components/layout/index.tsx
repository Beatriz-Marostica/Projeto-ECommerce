import { Outlet } from "react-router-dom";
import TopMenu from "@/components/top-menu";
import Footer from "@/components/footer/Footer";

export function Layout() {
  return (
    <>
      <TopMenu />
      <main style={{ paddingTop: "40px" }}>
        <Outlet />
      </main>

        <Footer />
    </>
  );
}
