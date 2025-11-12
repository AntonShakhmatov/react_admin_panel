// src/main.tsx

import React from "react";
import { createRoot } from 'react-dom/client'
import App from './App'
import { RouterProvider } from "react-router-dom";
import router from './router.tsx';
import { ContextProvider } from "./context/ContextProvider";

const el = document.getElementById('admin-root')
if (el) {
    createRoot(el).render(
    // <App />
    <React.StrictMode>
        <ContextProvider>
            <RouterProvider router={router} />
        </ContextProvider>
    </React.StrictMode>
)
} else {
    console.error('#admin-root not found')
}