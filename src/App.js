import "./App.css";
import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Navbar from "./Pages/Home/Navbar";
import Footer from "./Pages/Home/Footer";
import  Home from "./Pages/Home/Homescreen";


function App() {
  return (
    <div className="Schnock">
      <Router>
        <div>
          {window.location.pathname === '/' && <Navbar />}
          <Routes>
            <Route path="/" element={<Home />}></Route>
            <Route path="*" element={<div>404 Not Found</div>}></Route>
          </Routes>
          {window.location.pathname === '/' && <Footer />}
        </div>
      </Router>
    </div>
  );
}

export default App;
