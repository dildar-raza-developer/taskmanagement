
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./Navbar";
import Home from "./Home";
import Register from "./Register";
import AllUsers from "./Alluser";
import UpdateUser from "./Updateuser";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/users" element={<AllUsers />} />
        <Route path="/update/:id" element={<UpdateUser />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;
