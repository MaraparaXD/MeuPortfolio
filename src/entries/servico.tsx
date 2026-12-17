import { StrictMode } from "react";
import { hydrateRoot } from "react-dom/client";
import "../styles/fonts";
import "../styles/app.css";
import { SecurityService } from "../pages/SecurityService";

// O template gerado por src/seo/routes.ts marca a rota em data-page="svc-<slug>".
const root = document.getElementById("root")!;
const slug = (root.dataset.page ?? "").replace(/^svc-/, "");
hydrateRoot(root, <StrictMode><SecurityService slug={slug} /></StrictMode>);
