import React, { useState } from "react";

function StudentForm({ onSubmit, onCancel }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    age: "",
    parentName: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const success = await onSubmit({
      ...form,
      age: Number(form.age)
    });

    if (!success) return;

    setForm({
      name: "",
      email: "",
      age: "",
      parentName: ""
    });
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4">
      <h5>Create Student</h5>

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
        className="form-control mb-3"
        placeholder="Parent Name"
        name="parentName"
        maxLength={50}
        value={form.parentName}
        onChange={handleChange}
      />

      <div className="d-flex gap-2">
        <button className="btn btn-primary">Save Student</button>
        {onCancel ? (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onCancel}
          >
            Cancel
          </button>
        ) : null}
      </div>
    </form>
  );
}

export default StudentForm;
