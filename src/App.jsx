 import "./App.css";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

// Pages
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import ComparisonTable from "./components/ComparisonTable";
import PlansSection from "./components/PlansSection";
import PlansSection1 from "./components/PlansSection1";
import FAQSection from "./components/FAQSection";
import Footer from "./components/Footer";
import About_us from "./components/About_us";
import Login from "./components/Login";
import Signup from "./components/signup";

function Home() {
    return (
        <>
            <HeroSection />
            <ComparisonTable />
            <PlansSection />
            <PlansSection1 />
            <FAQSection />
            <Footer />
        </>
    );
}

function App() {
    return (
        <Router>
            <Navbar />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About_us />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="*" element={<Navigate to="/" />} />
            </Routes>
        </Router>
    );
}

export default App;
