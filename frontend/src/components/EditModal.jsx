import React, { useState } from "react";
import API from "../services/api";
import Swal from "sweetalert2";

function EditModal({ todo, refresh, closeModal }) {
  const [title, setTitle] = useState(todo.title);
  const [description, setDescription] = useState(todo.description);
  const [done, setDone] = useState(todo.done);

  const updateTodo = async (e) => {
    e.preventDefault();

    if (!title.trim()) {
      Swal.fire({
        icon: "warning",
        title: "Title Required",
      });
      return;
    }

    try {
      await API.put(`/${todo.id}`, {
        title,
        description,
        done,
      });

      Swal.fire({
        icon: "success",
        title: "Updated Successfully",
        timer: 1500,
        showConfirmButton: false,
      });

      refresh();
      closeModal();
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Update Failed",
      });
    }
  };

  return (
    <div
      className="modal d-block"
      style={{ background: "rgba(0,0,0,.5)" }}
    >
      <div className="modal-dialog">

        <div className="modal-content">

          <div className="modal-header bg-primary text-white">

            <h5>Edit Todo</h5>

            <button
              className="btn-close btn-close-white"
              onClick={closeModal}
            ></button>

          </div>

          <form onSubmit={updateTodo}>

            <div className="modal-body">

              <div className="mb-3">

                <label>Title</label>

                <input
                  className="form-control"
                  value={title}
                  onChange={(e) =>
                    setTitle(e.target.value)
                  }
                />

              </div>

              <div className="mb-3">

                <label>Description</label>

                <textarea
                  rows="3"
                  className="form-control"
                  value={description}
                  onChange={(e) =>
                    setDescription(e.target.value)
                  }
                />

              </div>

              <div className="form-check">

                <input
                  className="form-check-input"
                  type="checkbox"
                  checked={done}
                  onChange={(e) =>
                    setDone(e.target.checked)
                  }
                />

                <label className="form-check-label">
                  Completed
                </label>

              </div>

            </div>

            <div className="modal-footer">

              <button
                type="button"
                className="btn btn-secondary"
                onClick={closeModal}
              >
                Cancel
              </button>

              <button
                className="btn btn-success"
                type="submit"
              >
                Update Todo
              </button>

            </div>

          </form>

        </div>

      </div>
    </div>
  );
}

export default EditModal;