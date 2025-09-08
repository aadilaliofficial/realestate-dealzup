import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Buy from "./pages/Buy";
import Login from "./pages/Login";
import Register from "./pages/Register";

export default function App() {
  return (
    <Router>
      <div className="font-sans">
        {/* Navbar */}
        <nav className="flex justify-between items-center px-6 py-4 shadow">
          <Link to="/" className="text-xl font-bold text-blue-900">
            PropBot
          </Link>
          <div className="space-x-6">
            <Link to="/" className="hover:text-blue-900">Home</Link>
            <Link to="/buy" className="hover:text-blue-900">Buy</Link>
            <Link to="/login" className="hover:text-blue-900">Login / Register</Link>
          </div>
        </nav>

        {/* Routes */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/buy" element={<Buy />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </div>
    </Router>
  );
}
