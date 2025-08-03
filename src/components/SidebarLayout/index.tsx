import { Outlet } from "react-router";
import Sidebar from "./Sidebar";
// import ecobankHeader from "@/assets/ecobank-header.svg";
// import { Button } from "../ui/button";
// import useAuthStore from "@/stores/useAuthStore";

export default function SidebarLayout() {
  return (
    <div className="flex h-screen">
      <Sidebar />
      <main className="flex-1 overflow-auto">
        <Header />
        <Outlet />
      </main>
    </div>
  );
}

function Header() {
  // Get the setAuth function from your Zustand store
  // const logout = useAuthStore((state) => state.logout);
  return (
    <header className=" w-full  h-24 border-b-2 border-[#0082BB] flex justify-between items-center px-12">
      {/* <img src={ecobankHeader} /> */}
      {/* <Button
        variant={"ghost"}
        className="cursor-pointer"
        onClick={() => {
          logout();
        }}
      >
        Log out
      </Button> */}
    </header>
  );
}
