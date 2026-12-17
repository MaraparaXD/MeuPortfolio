import { StrictMode } from "react";
import { hydrateRoot } from "react-dom/client";
import "../styles/fonts";
import "../styles/app.css";
import { Blog } from "../pages/Blog";

hydrateRoot(document.getElementById("root")!, <StrictMode><Blog /></StrictMode>);
