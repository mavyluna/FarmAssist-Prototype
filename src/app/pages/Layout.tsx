import { Outlet, NavLink, useNavigate, useLocation } from "react-router";
import {
  Home,
  CloudRain,
  Sprout,
  TrendingUp,
  Settings as SettingsIcon,
  Bell,
  Globe2,
} from "lucide-react";

export function Layout() {
  const navigate = useNavigate();
  const location = useLocation();

  // active state for bottom nav
  const isActive = (path: string) => {
    if (path === "/" && location.pathname === "/") return true;
    if (path !== "/" && location.pathname.startsWith(path)) return true;
    return false;
  };

  const getPageTitle = () => {
    switch (location.pathname) {
      case "/":
        return "Magandang Araw!";
      case "/weather":
        return "Panahon (Weather)";
      case "/crops":
        return "Tanim at Ani (Crops)";
      case "/market":
        return "Presyo sa Merkado";
      case "/settings":
        return "Mga Setting";
      default:
        return "AgriKultura";
    }
  };

  return (
    <div className="flex flex-col h-screen max-h-screen bg-neutral-50 font-sans">
      {/* top bar */}
      <header className="flex-none bg-green-700 text-white px-4 py-3 sticky top-0 z-50 shadow-md flex justify-between items-center">
        <div className="flex flex-col">
          <h1 className="text-xl font-bold tracking-tight">{getPageTitle()}</h1>
          <span className="text-green-100 text-xs font-medium">Batanes, Philippines</span>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => navigate("/settings")}
            className="p-2 rounded-full hover:bg-green-600 active:bg-green-800 transition-colors"
            aria-label="Piliin ang Wika (Language)"
          >
            <Globe2 className="w-5 h-5" />
          </button>
          <button 
            className="p-2 rounded-full hover:bg-green-600 active:bg-green-800 transition-colors relative"
            aria-label="Mga Notipikasyon (Notifications)"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-green-700"></span>
          </button>
        </div>
      </header>

      {/* main content */}
      <main className="flex-1 overflow-y-auto pb-20 scroll-smooth">
        <div className="p-4 space-y-6">
          <Outlet />
        </div>
      </main>

      {/* bottom nav */}
      <nav className="flex-none bg-white border-t border-neutral-200 fixed bottom-0 w-full max-w-md pb-safe">
        <ul className="flex justify-around items-center h-16 px-2">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                `flex flex-col items-center justify-center w-16 h-full space-y-1 transition-colors ${
                  isActive ? "text-green-700" : "text-neutral-500 hover:text-green-600"
                }`
              }
            >
              <Home className={`w-6 h-6 ${isActive("/") ? "fill-green-100" : ""}`} />
              <span className="text-[10px] font-medium">Home</span>
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/weather"
              className={({ isActive }) =>
                `flex flex-col items-center justify-center w-16 h-full space-y-1 transition-colors ${
                  isActive ? "text-green-700" : "text-neutral-500 hover:text-green-600"
                }`
              }
            >
              <CloudRain className={`w-6 h-6 ${isActive("/weather") ? "fill-green-100" : ""}`} />
              <span className="text-[10px] font-medium">Weather</span>
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/crops"
              className={({ isActive }) =>
                `flex flex-col items-center justify-center w-16 h-full space-y-1 transition-colors ${
                  isActive ? "text-green-700" : "text-neutral-500 hover:text-green-600"
                }`
              }
            >
              <Sprout className={`w-6 h-6 ${isActive("/crops") ? "fill-green-100" : ""}`} />
              <span className="text-[10px] font-medium">Crops</span>
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/market"
              className={({ isActive }) =>
                `flex flex-col items-center justify-center w-16 h-full space-y-1 transition-colors ${
                  isActive ? "text-green-700" : "text-neutral-500 hover:text-green-600"
                }`
              }
            >
              <TrendingUp className={`w-6 h-6 ${isActive("/market") ? "fill-green-100" : ""}`} />
              <span className="text-[10px] font-medium">Market</span>
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/settings"
              className={({ isActive }) =>
                `flex flex-col items-center justify-center w-16 h-full space-y-1 transition-colors ${
                  isActive ? "text-green-700" : "text-neutral-500 hover:text-green-600"
                }`
              }
            >
              <SettingsIcon className={`w-6 h-6 ${isActive("/settings") ? "fill-green-100" : ""}`} />
              <span className="text-[10px] font-medium">Settings</span>
            </NavLink>
          </li>
        </ul>
      </nav>
    </div>
  );
}
