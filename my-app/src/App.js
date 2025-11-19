import React from "react";
import Home from "./screen/Home";
import Login from "./screen/Login";
import '../node_modules/bootstrap/dist/css/bootstrap.min.css';
import '../node_modules/bootstrap/dist/js/bootstrap.bundle.min.js';
import '../node_modules/bootstrap/dist/js/bootstrap.min.js';
import { BrowserRouter as Router, Routes, Route, } from "react-router-dom";
const App = () => {
  return (
    <Router>
      <div>
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
        </Routes>

      </div>
    </Router>
  );
};

export default App;
