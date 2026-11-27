import React from "react";
import ReactDOM from "react-dom/client";
import App from "./components/App/App";
import { QueryClient } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { QueryClientProvider as ReactQueryClientProvider } from "@tanstack/react-query";
// Нормалізація стилів
import "modern-normalize";

const queryClient = new QueryClient();

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <ReactQueryClientProvider client={queryClient}>
      <App />
      <ReactQueryDevtools initialIsOpen={false} />
    </ReactQueryClientProvider>
  </React.StrictMode>,
);
