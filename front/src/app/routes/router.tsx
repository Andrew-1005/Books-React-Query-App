import { createBrowserRouter } from "react-router";
import Layout from "../layout/Layout";
import CategoriesPage from "../../pages/categories/CategoriesPage";
import BooksPage from "../../pages/books/BooksPage";
import CartPage from "../../pages/cart/CartPage";
import RegisterPage from "../../pages/register/RegisterPage";
import LoginPage from "../../pages/login/LoginPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "/categories",
        element: <CategoriesPage />,
      },
      {
        path: "/books",
        element: <BooksPage />,
      },
      {
        path: "/cart",
        element: <CartPage />,
      },
      {
        path: "/register",
        element: <RegisterPage />,
      },
      {
        path: "/login",
        element: <LoginPage />,
      },
    ],
  },
]);
