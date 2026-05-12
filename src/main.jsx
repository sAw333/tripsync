import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import Container from "./components/layout/Container/Container.jsx";
import "./styles/main.scss";
import "remixicon/fonts/remixicon.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Container>
      <App />
    </Container>
  </StrictMode>,
);
