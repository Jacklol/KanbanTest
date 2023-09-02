import React from "react"
import ReactDOM from "react-dom/client"
import "./index.scss"
import { App } from "./app"

const appContainer = document.querySelector("body")
const root = ReactDOM.createRoot(appContainer)
root.render(
    <React.StrictMode>
        <App />
    </React.StrictMode>
)
