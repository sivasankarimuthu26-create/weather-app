import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./Home";
import About from "./About";
import Students from "./Students";
import Weather from "./Weather";

function App() {
    return (
        <BrowserRouter>
            <nav style={{ background: "#333", padding: "10px" }}>
                <Link to="/" style={{ color: "white", marginRight: "20px",
                                      textDecoration: "none" }}>Home</Link>
                <Link to="/weather" style={{ color: "white", marginRight: "20px",
                                             textDecoration: "none" }}>Weather</Link>
                <Link to="/students" style={{ color: "white", marginRight: "20px",
                                              textDecoration: "none" }}>Students</Link>
                <Link to="/about" style={{ color: "white",
                                           textDecoration: "none" }}>About</Link>
            </nav>

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/weather" element={<Weather />} />
                <Route path="/students" element={<Students />} />
                <Route path="/about" element={<About />} />
                <Route path="*" element={<h1 style={{ padding: "20px" }}>
                    404 - Page Not Found!
                </h1>} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;