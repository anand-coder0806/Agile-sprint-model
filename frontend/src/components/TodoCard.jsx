import React, { useState } from "react";
import API from "../services/api";
import Swal from "sweetalert2";
import EditModal from "./EditModal";

import {
  FaTrash,
  FaEdit,
  FaCheckCircle,
  FaClock,
} from "react-icons/fa";

function TodoCard({ todo, refresh }) {
  const [showEdit, setShowEdit] = useState(false);

  const deleteTodo = async () => {
    const result = await Swal.fire({
      title: "Delete Todo?",
      text: "You won't be able to recover it.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      confirmButtonText: "Delete",
    });

    if (!result.isConfirmed) return;

    try {
      await API.delete(`/${todo.id}`);

      Swal.fire({
        icon: "success",
        title: "Deleted",
        text: "Todo Deleted Successfully",
        timer: 1500,
        showConfirmButton: false,
      });

      refresh();
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Unable to delete todo",
      });
    }
  };

  return (
    <>
      <div className="card shadow h-100">

        <div className="card-body">

          <h5>{todo.title}</h5>

          <p className="text-muted">
            {todo.description || "No Description"}
          </p>

          {todo.done ? (
            <span className="badge bg-success">
              <FaCheckCircle /> Completed
            </span>
          ) : (
            <span className="badge bg-warning text-dark">
              <FaClock /> Pending
            </span>
          )}

        </div>

        <div className="card-footer d-flex justify-content-between">

          <button
            className="btn btn-primary"
            onClick={() => setShowEdit(true)}
          >
            <FaEdit /> Edit
          </button>

          <button
            className="btn btn-danger"
            onClick={deleteTodo}
          >
            <FaTrash /> Delete
          </button>

        </div>
      </div>

      {showEdit && (
        <EditModal
          todo={todo}
          refresh={refresh}
          closeModal={() => setShowEdit(false)}
        />
      )}
    </>
  );
}

export default TodoCard;