import { createBrowserRouter } from "react-router-dom";
import { Products } from "../pages/Products";
import { Layout } from "../pages/Layout";
import { ProductDetail } from "../pages/ProductDetails";
import { AddProduct } from "../pages/AddProduct";
import { NotFound } from "../pages/404";
import { ProductEdit } from "../pages/ProductEdit";


export const routes = createBrowserRouter([
  {
    path: "",
    element: <Layout />,
    children: [
      { path: "", element: <Products /> },
      { path: "add", element: <AddProduct /> },
      { path: "products/:id", element: <ProductDetail /> },

      { path: "products/:id/edit", element: <ProductEdit /> },
    ],
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);