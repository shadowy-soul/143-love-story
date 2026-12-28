import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./styles.css";
import "./interactive.css";
import StoryNavigation from "./StoryNavigation";

// The root component is mounted once here. The story itself lives in App.tsx.
ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <>
      <App />
      <StoryNavigation />
    </>
  </React.StrictMode>,
);