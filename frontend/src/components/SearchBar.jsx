import React from "react";
import { FaSearch } from "react-icons/fa";

function SearchBar({ search, setSearch }) {
  return (
    <div className="card shadow-sm mb-3">
      <div className="card-body">

        <div className="input-group">

          <span className="input-group-text">
            <FaSearch />
          </span>

          <input
            type="text"
            className="form-control"
            placeholder="Search Todo..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

        </div>

      </div>
    </div>
  );
}

export default SearchBar;