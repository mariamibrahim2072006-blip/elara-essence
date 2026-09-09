import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./index.css";

// كود ذكي لتفعيل أي زرار تالف في الموقع بالكامل أوتوماتيكياً
if (typeof window !== 'undefined') {
  window.addEventListener('click', (e) => {
    const target = (e.target as HTMLElement).closest('a, button');
    if (target) {
      const text = target.textContent?.trim().toUpperCase();
      // لو الزرار مكتوب عليه حاجة من دول، هينقله للمتجر فوراً لوحده!
      if (text === 'EXPLORE SCENTS' || text === 'SHOP CANDLES' || text === 'VIEW ALL CANDLES' || text === 'DISCOVER THE RITUAL') {
        e.preventDefault();
        window.location.href = '/shop';
      }
    }
  });
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);