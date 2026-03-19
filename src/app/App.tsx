import { RouterProvider } from "react-router";
import { router } from "./routes";

export default function App() {
  return (
    <div className="flex justify-center bg-zinc-100 min-h-screen">
      <div className="w-full max-w-md bg-white min-h-screen shadow-2xl overflow-hidden relative">
        <RouterProvider router={router} />
      </div>
    </div>
  );
}
