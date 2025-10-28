import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import { Alarmes } from "../pages/alarmes";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },

  {
    path: "/alarmes",
    element: <Alarmes />,
  },
]);
