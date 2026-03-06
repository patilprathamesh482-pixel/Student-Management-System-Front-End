import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { updateStudent } from "../api/studentApi";

const emptyForm = {
  name: "",
  email: "",
  age: "",
  parentName: ""
};

function EditStudentModal({ student, onClose, refresh }) {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (!student) {
      setForm(emptyForm);
      return;
    }

    setForm({
      name: student.name ?? "",
      email: student.email ?? "",
      age: student.age ?? "",
      parentName: student.parentName ?? ""
    });
  }, [student]);

  if (!student) return null;

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await updateStudent(student.id, {
        ...form,
        age: Number(form.age)
      });

      Swal.fire("Success", "Student updated", "success");
      refresh();
      onClose();
    } catch (error) {
      const message =
        error?.response?.data?.message || "Failed to update student";
      Swal.fire("Error", message, "error");
    }
  };

  return (
    <div className="modal show d-block" tabIndex="-1" role="dialog">
      <div className="modal-dialog" role="document">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Edit Student</h5>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="modal-body">
              <input
                className="form-control mb-2"
                placeholder="Name"
                name="name"
                maxLength={50}
                value={form.name}
                onChange={handleChange}
              />

              <input
                className="form-control mb-2"
                placeholder="Email"
                name="email"
                maxLength={50}
                value={form.email}
                onChange={handleChange}
              />

              <input
                className="form-control mb-2"
                placeholder="Age"
                name="age"
                value={form.age}
                onChange={handleChange}
              />

              <input
                className="form-control"
                placeholder="Parent Name"
                name="parentName"
                maxLength={50}
                value={form.parentName}
                onChange={handleChange}
              />
            </div>

            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={onClose}
              >
                Cancel
              </button>

              <button type="submit" className="btn btn-primary">
                Save
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default EditStudentModal;
