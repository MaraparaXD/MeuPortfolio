import { StrictMode } from "react";
import { hydrateRoot } from "react-dom/client";
import "../styles/fonts";
import "../styles/app.css";
import { Security } from "../pages/Security";

hydrateRoot(document.getElementById("root")!, <StrictMode><Security /></StrictMode>);
