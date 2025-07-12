import { Outlet } from "react-router";
import Sidebar from "./Sidebar";
import ecobankHeader from "@/assets/ecobank-header.svg"

export default function SidebarLayout() {
  return (
    <div className="flex h-screen">
      <Sidebar/>
      <main className="flex-1 overflow-auto">
        <Header/>
        <Outlet/>
      </main>
    </div>
  );
}

function Header() {
  return(
    <header className=" w-full  h-24 border-b-2 border-[#0082BB] flex justify-start items-center px-12">
      <img src={ecobankHeader}/>
    </header>
  )
}