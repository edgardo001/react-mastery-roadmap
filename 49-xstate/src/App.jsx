import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import TrafficLightPage from "./pages/TrafficLightPage";
import AuthFlowPage from "./pages/AuthFlowPage";
import CheckoutPage from "./pages/CheckoutPage";

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/traffic-light" element={<TrafficLightPage />} />
          <Route path="/auth-flow" element={<AuthFlowPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
        </Routes>
      </main>
    </div>
  );
}
