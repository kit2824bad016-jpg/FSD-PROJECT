import { Routes, Route } from "react-router-dom";
import Nav from "./components/Nav.jsx";
import Home from "./Components/Home.jsx";
import About from "./Components/About.jsx";
import Contact from "./Components/Contact.jsx";
import Register from "./Components/Register.jsx";
import Login from "./Components/Login.jsx";
import AddDonor from "./Components/AddDonor.jsx";
import ViewDonors from "./Components/ViewDonors.jsx";
import BloodRequest from "./Components/BloodRequest.jsx";

export default function App() {
  return (
    <>
      <Nav />
      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/add-donor" element={<AddDonor />} />
          <Route path="/donors" element={<ViewDonors />} />
          <Route path="/request" element={<BloodRequest />} />
        </Routes>
      </div>
    </>
  );
}
