  import { lazy, Suspense } from "react";
  import { createRoot } from "react-dom/client";
  import App from "./App.tsx";
  import "./index.css";

  const FlyersPage = lazy(() => import("./components/flyers/FlyersPage"));
  const isFlyersPage = window.location.pathname.replace(/\/+$/, "") === "/flyers";

  createRoot(document.getElementById("root")!).render(
    isFlyersPage ? <Suspense fallback={null}><FlyersPage /></Suspense> : <App />
  );
