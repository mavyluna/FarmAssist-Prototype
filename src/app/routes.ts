import { createBrowserRouter } from "react-router";
import { Layout } from "./pages/Layout";
import { Home } from "./pages/Home";
import { Weather } from "./pages/Weather";
import { Crops } from "./pages/Crops";
import { Market } from "./pages/Market";
import { Settings } from "./pages/Settings";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "weather", Component: Weather },
      { path: "crops", Component: Crops },
      { path: "market", Component: Market },
      { path: "settings", Component: Settings },
    ],
  },
]);
