import "./index.css";
import { createRoot } from "react-dom/client";
import "bootstrap/dist/css/bootstrap.min.css";
import { StrictMode } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import CardDetail from "./route/CardDetail";
import App from "./route/App";
import { Provider } from "react-redux";
import config from "./store";
import Home from "./route/Home";
import RoutePage from "./route/RoutePage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <RoutePage />,
    children: [
      {
        path: "/",
        element: <App></App>,
      },
      {
        path: "CardDetail",
        element: <CardDetail></CardDetail>,
      },
      {
        path: "home",
        element: <Home></Home>,
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={config}>
      <RouterProvider router={router}></RouterProvider>
    </Provider>
  </StrictMode>
);
