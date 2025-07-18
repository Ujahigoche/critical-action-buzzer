import { Link, useLocation } from "react-router";
import { Grid3X3, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";

const navigationItems = [
  { id: "home", label: "Home", icon: Grid3X3, path: "/" },
  // {
  //   id: "issues",
  //   label: "My Issues",
  //   icon: FileText,
  //   path: "/issues",
  // },
  // { id: "history", label: "History", icon: Clock, path: "/history" },
  // { id: "settings", label: "Settings", icon: Settings, path: "/dashboard/settings" },
];

export default function Sidebar() {
  const location = useLocation();

  return (
    <div className="bg-ecobank-sidebar w-80 font-poppins flex flex-col">
      {/* Navigation Content - grows to fill available space */}
      <div className="flex-1 overflow-y-auto">
        <nav className="ml-9 mt-80">
          <div className="space-y-2">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;

              return (
                <Link
                  key={item.id}
                  to={item.path}
                  className={cn(
                    "w-full flex items-center gap-3 px-4 py-3 text-left transition-all duration-200 rounded-l-2xl  ",
                    isActive
                      ? "bg-white text-sidebar-active font-bold"
                      : "text-sidebar-inactive hover:bg-white/10"
                  )}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        </nav>

        <div className="mt-[160px]">
          <button className="ml-5 flex items-center gap-4 px-4 py-3 text-left text-sidebar-inactive hover:bg-white/10 transition-all duration-200 rounded-lg cursor-pointer">
            <LogOut className="w-5 h-5" />
            <span className="text-sm">Log Out</span>
          </button>
        </div>
      </div>

      <div className="px-4 py-4 mb-24">
        <p className="text-xs text-sidebar-inactive">Powered by Ecobank</p>
      </div>
    </div>
  );
}
