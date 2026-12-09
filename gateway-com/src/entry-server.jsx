// Server entry for build-time prerendering (see scripts/prerender.mjs).
// Rendered with react-dom/server — no browser APIs run here, so keep
// render-path code free of window/document access (effects are fine).
import { renderToString } from "react-dom/server";
import App from "./App.jsx";

export const routes = ["/", "/work", "/work/pharmaceutical-intelligence", "/work/spinwave", "/work/witness", "/work/ai-operations", "/work/product-development", "/about", "/insights", "/contact", "/projects/archive", "/resume", "/donate", "/patron", "/first-build", "/terms", "/privacy", "/thoughts", "/projects", "/testimonials", "/audit", "/404"];

export function render(path) {
  return renderToString(<App path={path} />);
}
