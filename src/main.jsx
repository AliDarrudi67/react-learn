import { createRoot } from "react-dom/client";
// import App from './App.jsx'
import Footer from "./components/footer/Footer";
import Header from "./components/header/Header";
import "./index.css";
import Home from "./pages/home/Home";

createRoot(document.getElementById("root")).render(
  // <StrictMode>
  <>
    <Header />
    <Home />
    <Footer />
  </>
  // </StrictMode>,
);
