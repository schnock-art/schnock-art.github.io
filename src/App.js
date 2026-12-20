import "./App.css";
import Navbar from "./Pages/Home/Navbar";
import Footer from "./Pages/Home/Footer";
import Home from "./Pages/Home/Homescreen";

export default function App() {
  if (!["/", "/index.html"].includes(window.location.pathname)) {
    return <div>404 Not Found</div>;
  }
  return (
    <div className="Schnock">
      <Navbar />
      <Home />
      <Footer />
    </div>
  );
}
