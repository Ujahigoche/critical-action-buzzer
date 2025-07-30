import { Link, useLocation, useNavigate } from "react-router";
import { Grid3X3, LogOut, FileText, Clock, ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";

const navigationItems = [
  { id: "home", label: "Home", icon: Grid3X3, path: "/" },
  { id: "issues", label: "My Issues", icon: FileText, path: "/issues" },
  { id: "history", label: "History", icon: Clock, path: "/history" },
];

export default function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleBackClick = () => {
    navigate(-1);
  };

  return (
    <div className="bg-ecobank-sidebar w-80 font-poppins flex flex-col">
      {/* Back Arrow Button */}
      <div className="px-4 pt-6">
        <button
          onClick={handleBackClick}
          className="flex items-center justify-center w-8 h-8 text-sidebar-inactive hover:bg-white/10 transition-all duration-200 rounded-lg cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
      </div>

      {/* Navigation Content */}
      <div className="flex-1 overflow-y-auto">
        <nav className="ml-9 mt-72">
          <div className="space-y-2">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;

              return (
                <Link
                  key={item.id}
                  to={item.path}
                  className={cn(
                    "w-full flex items-center gap-3 px-4 py-3 text-left transition-all duration-200 rounded-l-2xl",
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

        {/* Logout Button */}
        <div className="mt-[120px]">
          <button className="ml-5 flex items-center gap-4 px-4 py-3 text-left text-sidebar-inactive hover:bg-white/10 transition-all duration-200 rounded-lg cursor-pointer">
            <LogOut className="w-5 h-5" />
            <span className="text-sm">Log Out</span>
          </button>
        </div>
      </div>

      {/* Footer */}
      <div className="px-4 py-4 mb-24">
        <p className="text-xs text-sidebar-inactive">Powered by the Innovations Unit</p>
      </div>
    </div>
  );
}