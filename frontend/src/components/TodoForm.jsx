import React, { useState } from "react";
import API from "../services/api";
import Swal from "sweetalert2";

function TodoForm({ refresh }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [done, setDone] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim()) {
      Swal.fire({
        icon: "warning",
        title: "Title Required",
        text: "Please enter todo title",
      });
      return;
    }

    try {
      await API.post("/", {
        title,
        description,
        done,
      });

      Swal.fire({
        icon: "success",
        title: "Success",
        text: "Todo Added Successfully",
        timer: 1500,
        showConfirmButton: false,
      });

      setTitle("");
      setDescription("");
      setDone(false);

      refresh();
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Unable to create todo",
      });
    }
  };

  return (
    <div className="card shadow mb-4">
      <div className="card-header bg-primary text-white">
        <h4>Add New Todo</h4>
      </div>

      <div className="card-body">
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Title</label>

            <input
              className="form-control"
              placeholder="Enter Todo Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Description</label>

            <textarea
              className="form-control"
              rows="3"
              placeholder="Enter Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className="form-check mb-3">
            <input
              type="checkbox"
              className="form-check-input"
              checked={done}
              onChange={(e) => setDone(e.target.checked)}
            />

            <label className="form-check-label">
              Completed
            </label>
          </div>

          <button className="btn btn-success w-100">
            Add Todo
          </button>
        </form>
      </div>
    </div>
  );
}

export default TodoForm;