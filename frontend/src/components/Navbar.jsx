import React from "react";
import { FaCheckCircle } from "react-icons/fa";

function Navbar() {
  return (
    <nav className="navbar navbar-dark bg-primary shadow">
      <div className="container">

        <h3 className="text-white">

          <FaCheckCircle />

          {" "}Todo Management

        </h3>

      </div>
    </nav>
  );
}

export default Navbar;