import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import TourDetail from "./pages/TourDetail";

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-blue-900 text-white p-4 flex justify-center gap-6 shadow-md sticky top-0 z-50">
        <Link to="/" className="hover:text-orange-400 font-bold">
          Trang chủ
        </Link>
        <Link to="/about" className="hover:text-orange-400 font-bold">
          Giới thiệu
        </Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/tour/:id" element={<TourDetail />} />
      </Routes>
    </div>
  );
}

export default App;
