/* eslint-disable no-console, no-useless-escape*/

import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import { Router } from "./router.tsx";
ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Router />
  </React.StrictMode>
);

console.log(`

/$$$$$$ /$$$$$$$$ /$$$$$$$$ /$$$$$$$$       /$$$$$$ /$$   /$$  /$$$$$$   /$$$$$$  /$$$$$$$$        /$$$$$$  /$$$$$$$ 
|_  $$_/| $$_____/| $$_____/| $$_____/      |_  $$_/| $$$ | $$ /$$__  $$ /$$__  $$|__  $$__/       /$$__  $$| $$__  $$
  | $$  | $$      | $$      | $$              | $$  | $$$$| $$| $$  \__/| $$  \ $$   | $$         | $$  \__/| $$  \ $$
  | $$  | $$$$$   | $$$$$   | $$$$$           | $$  | $$ $$ $$|  $$$$$$ | $$$$$$$$   | $$         |  $$$$$$ | $$$$$$$ 
  | $$  | $$__/   | $$__/   | $$__/           | $$  | $$  $$$$ \____  $$| $$__  $$   | $$          \____  $$| $$__  $$
  | $$  | $$      | $$      | $$              | $$  | $$\  $$$ /$$  \ $$| $$  | $$   | $$          /$$  \ $$| $$  \ $$
 /$$$$$$| $$$$$$$$| $$$$$$$$| $$$$$$$$       /$$$$$$| $$ \  $$|  $$$$$$/| $$  | $$   | $$         |  $$$$$$/| $$$$$$$/
|______/|________/|________/|________/      |______/|__/  \__/ \______/ |__/  |__/   |__/          \______/ |_______/ 
`);
console.log(
  "%cDeveloped with 💖 by Mahdi Chaari",
  "font-weight: bold; font-size: 18px;"
);

console.log("Email: mahdi.chaari@ieee.org");
console.log(
  "%cLinkedIn profile",
  "",
  "https://www.linkedin.com/in/mahdi-chaari-5195421b9/"
);
