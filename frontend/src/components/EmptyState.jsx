import React from "react";
import { FaClipboardList } from "react-icons/fa";

function EmptyState() {
  return (
    <div className="card shadow mt-5">

      <div className="card-body text-center p-5">

        <FaClipboardList
          size={80}
          color="#0d6efd"
        />

        <h3 className="mt-4">
          No Todos Found
        </h3>

        <p className="text-muted">
          Create your first todo to get started.
        </p>

      </div>

    </div>
  );
}

export default EmptyState;