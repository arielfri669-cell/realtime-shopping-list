
import React from "react"
import { createRoot } from "react-dom/client"
import App from "./App"

import { ShoppingProvider } from "./context/ShoppingContext"
  
import "./index.css"

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ShoppingProvider>
      <App />
    </ShoppingProvider>
  </React.StrictMode>
)
