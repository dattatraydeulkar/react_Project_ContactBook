import { useState } from "react";
import Login from "../component/login/login.jsx";
import Register from "../component/register/regester.jsx";
import Contact from "../component/firstContact/contact.jsx";
import { Routes,Route } from "react-router-dom";
import "./App.css";

function App() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
  );
}

export default App;
