import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import { Router } from "./router.tsx";
import { client } from "@/utils/contentful";
client;
ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Router />
  </React.StrictMode>
);
