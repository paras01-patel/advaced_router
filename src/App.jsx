import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { Routes,Route } from "react-router-dom";
import Nofound from "./components/Nofound";

function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/contact" element={<Contact/>}/>
        <Route path="*" element={<Nofound/>}/>  
        {/* agar koi page nahi hia to usse dikhanee ke liye  */}

      </Routes>
      <Footer />
    </div>
  );
}

export default App;