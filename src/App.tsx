import { Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import NavBar from "./components/NavBar";
import Landing from "./pages/Landing";
import Swap from "./pages/Swap";
import Pool from "./pages/Pool";

export default function App() {
  return (
    <AuthProvider>
      <div className="min-h-screen bg-bg-base font-body text-text-primary">
        <NavBar />
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/swap" element={<Swap />} />
          <Route path="/pool" element={<Pool />} />
        </Routes>
      </div>
    </AuthProvider>
  );
}
