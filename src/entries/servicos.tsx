import { StrictMode } from "react";
import { hydrateRoot } from "react-dom/client";
import "../styles/fonts";
import "../styles/app.css";
import { Services } from "../pages/Services";

hydrateRoot(document.getElementById("root")!, <StrictMode><Services /></StrictMode>);
