import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import SecondaryNavbar from "./components/SecondaryNavbar";
import Home from "./pages/Home";

const App = () => {
  return (
    <>
      <Navbar />
      <div className="container-fluid">
        <div className="row flex-nowrap">
          {/* Sidebar */}
          <div className="col-12 col-md-2 col-lg-1 px-0 bg-white d-none d-md-block text-secondary">
            <Sidebar />
          </div>

          {/* Main Content */}
          <div className="col px-0 bg-white">
            <SecondaryNavbar />
            <Routes>
              <Route path="/" element={<Home />} />
            </Routes>
          </div>
        </div>
      </div>
    </>
  );
};

export default App;
