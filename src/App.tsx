import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import DatBanPage from "./pages/DatBanPage";
import OrderPage from "./pages/OrderPage";
import ThanhToanPage from "./pages/ThanhToanPage";
import ThongKeMonAnPage from "./pages/ThongKeMonAnPage";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        {/* Trang chính (full màn hình, không container) */}
        <Route path="/" element={<Home />} />

        {/* Các trang khác bọc trong container */}
        <Route
          path="/about"
          element={
            <div className="container mt-3">
              <About />
            </div>
          }
        />
        <Route
          path="/contact"
          element={
            <div className="container mt-3">
              <Contact />
            </div>
          }
        />
        <Route
          path="/datban"
          element={
            <div className="container mt-3">
              <DatBanPage />
            </div>
          }
        />
        <Route
          path="/order"
          element={
            <div className="container mt-3">
              <OrderPage />
            </div>
          }
        />
        <Route
          path="/thanhtoan"
          element={
            <div className="container mt-3">
              <ThanhToanPage />
            </div>
          }
        />
        <Route
          path="/thongke"
          element={
            <div className="container mt-3">
              <ThongKeMonAnPage />
            </div>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
