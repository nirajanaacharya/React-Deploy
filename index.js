import React from "react";
import { createRoot } from "react-dom/client";

const rootElement = document.getElementById("root");
const root = createRoot(rootElement);

// create element
const h1Element = React.createElement("h1", null, "Hello");

// render to DOM
root.render(h1Element);
