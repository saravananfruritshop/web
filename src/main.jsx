import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, MemoryRouter } from "react-router-dom";
import App from "./App";
import "./styles/main.css";

document.documentElement.classList.add("js");

// The single-file preview has no server, so it keeps routes in memory instead of the URL.
const Router = __MEMORY_ROUTER__ ? MemoryRouter : BrowserRouter;
const routerProps = __MEMORY_ROUTER__ ? {} : { basename: import.meta.env.BASE_URL };

createRoot(document.getElementById("root")).render(
  <React.StrictMode><Router {...routerProps}><App /></Router></React.StrictMode>
);

// ---- Boot loader -----------------------------------------------------------
// index.html shows the rotating logo immediately. Here we wait until every
// image of the site is downloaded (or a safety timeout), then fade the loader
// away and reveal the finished page.
const BOOT_MAX_WAIT_MS = 12000;  // never trap the visitor behind the loader
const BOOT_MIN_SHOW_MS = 700;    // brief moment so the logo is actually seen

const bootUrls = [
  `${import.meta.env.BASE_URL}favicon.png`,
  ...Object.values(import.meta.glob("./assets/images/*", { query: "?url", import: "default", eager: true })),
];

function preloadImages(urls) {
  let done = 0;
  const total = Math.max(urls.length, 1);
  const tick = () => {
    done += 1;
    // feed the loader's progress bar with the real loaded-image count
    document.documentElement.style.setProperty("--boot-p", String(Math.round((done / total) * 100)));
  };
  return Promise.all(urls.map((src) => new Promise((resolve) => {
    const im = new Image();
    im.onload = () => { tick(); resolve(src); };
    im.onerror = () => { tick(); resolve(src); }; // a broken image must not block the site
    im.src = src;
  })));
}

function windowLoaded() {
  return new Promise((resolve) => {
    if (document.readyState === "complete") return resolve();
    window.addEventListener("load", () => resolve(), { once: true });
  });
}

function hideBootLoader() {
  const boot = document.getElementById("boot");
  if (!boot) return;
  boot.classList.add("hide");
  setTimeout(() => boot.remove(), 600);
}

const ready = Promise.race([
  preloadImages(bootUrls),
  windowLoaded(),
  new Promise((resolve) => setTimeout(resolve, BOOT_MAX_WAIT_MS)),
]);
Promise.all([ready, new Promise((r) => setTimeout(r, BOOT_MIN_SHOW_MS))]).then(hideBootLoader);
