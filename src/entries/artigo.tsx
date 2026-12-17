import { StrictMode } from "react";
import { hydrateRoot } from "react-dom/client";
import "../styles/fonts";
import "../styles/app.css";
import { Article } from "../pages/Article";

// O template gerado por src/seo/routes.ts marca a rota em data-page="post-<slug>".
const root = document.getElementById("root")!;
const slug = (root.dataset.page ?? "").replace(/^post-/, "");
hydrateRoot(root, <StrictMode><Article slug={slug} /></StrictMode>);
