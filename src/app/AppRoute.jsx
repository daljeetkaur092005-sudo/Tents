
import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router";

import MainLayout from "../Layout/MainLayout";
import SplashLayout from "../Layout/SplashLayout";

import Home from "../Features/pages/Home";
import Subcategories from "../Features/pages/Subcategories";
import Products from "../Features/pages/Products";

const router = createBrowserRouter([
  {
    element: <SplashLayout />,
    children: [
      {
        path: "/",
        element: <MainLayout />,
        children: [
          {
            index: true,
            element: <Home />,
          },
          {
            path: "products",
            element: <Products />,
          },
          {
            path: "category/:id",
            element: <Subcategories />,
          },
          {
            path: "category/:id/:subId",
            element: <Products />,
          },
        ],
      },
    ],
  },
]);

export default function AppRoute() {
  return <RouterProvider router={router} />;
}
