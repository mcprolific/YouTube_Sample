import React from "react";
import youimg from '../assets/youtubelogo.png';
// import youimg2 from '../assets/mcp.png';

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-primary bg-white p-3">
      <div className="container-fluid">
        {/* Hamburger + Brand */}
        <div className="d-flex align-items-center">
          <button className="navbar-toggler" type="button">
            <span className="navbar-toggler-icon"></span>
          </button>
          <a className="navbar-brand ms-2" href="#">
            <img src={youimg} alt="YouTube" height="30" />
          </a>
        </div>

        {/* Search bar */}
        <form className="d-none d-md-flex flex-grow-1 mx-3">
          <input
            className="form-control me-2"
            type="search"
            placeholder="Search"
            aria-label="Search"
          />
        </form>

        {/* Right icons */}
        <div className="d-flex align-items-center">
          <button className="btn btn-white me-2" type="button">🎤</button>
          <button className="btn btn-white me-2" type="button">📷</button>
          <button className="btn btn-white me-2" type="button">🔔</button>
          <div className="rounded-circle bg-primary" style={{ width: "32px", height: "32px" }}>
            {/* <img src={youimg2}  /> */}

          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
