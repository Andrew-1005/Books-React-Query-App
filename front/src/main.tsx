import { createRoot } from "react-dom/client";
import "./index.css";
import { RouterProvider } from "react-router";
import { router } from "./app/routes/router";
import AuthProvider from "./app/provider/AuthProvider";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./shered/query/queryClient";

createRoot(document.getElementById("root")!).render(
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </QueryClientProvider>,
);
