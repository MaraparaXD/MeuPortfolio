import { StrictMode } from "react";
import { hydrateRoot } from "react-dom/client";
import "../styles/fonts";
import "../styles/app.css";
import { NotFound } from "../pages/NotFound";

hydrateRoot(document.getElementById("root")!, <StrictMode><NotFound /></StrictMode>);
