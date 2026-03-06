import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";

import {
  getStudents,
  getStudent,
  createStudent,
  deleteStudent
} from "../api/studentApi";

import StudentForm from "./StudentForm";
import Pagination from "./Pagination";
import EditStudentModal from "./EditStudentModal";
import ViewStudentModal from "./ViewStudentModal";

function StudentList() {
  const [students, setStudents] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [limit, setLimit] = useState(10);
  const [search, setSearch] = useState("");
  const [totalCount, setTotalCount] = useState(0);
  const [editingStudent, setEditingStudent] = useState(null);
  const [viewingStudent, setViewingStudent] = useState(null);
  const [showCreateForm, setShowCreateForm] = useState(false);

  const loadStudents = async () => {
    const res = await getStudents(page, limit, search);

    setStudents(res.data.data);
    setTotalPages(res.data.meta?.totalPages ?? 1);
    setTotalCount(
      res.data.meta?.totalCount ??
      res.data.meta?.totalItems ??
      res.data.meta?.total ??
      0
    );
  };

  useEffect(() => {
    loadStudents();
  }, [page, limit, search]);

  const handleCreate = async (data) => {
    try {
      await createStudent(data);

      Swal.fire("Success", "Student created", "success");
      setShowCreateForm(false);

      if (page === 1) {
        loadStudents();
        return true;
      }

      setPage(1);
      return true;
    } catch (error) {
      const message =
        error?.response?.data?.message || "Failed to create student";

      Swal.fire("Error", message, "error");
      return false;
    }
  };

  const handleView = async (id) => {
    try {
      const res = await getStudent(id);
      setViewingStudent(res.data.data ?? res.data);
    } catch (error) {
      const message =
        error?.response?.data?.message || "Failed to fetch student";
      Swal.fire("Error", message, "error");
    }
  };

  const handleEdit = async (id) => {
    try {
      const res = await getStudent(id);
      setEditingStudent(res.data.data ?? res.data);
    } catch (error) {
      const message =
        error?.response?.data?.message || "Failed to fetch student";
      Swal.fire("Error", message, "error");
    }
  };

  const handleDelete = async (id) => {
    const confirm = await Swal.fire({
      title: "Delete student?",
      text: "This action cannot be undone.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Delete"
    });

    if (!confirm.isConfirmed) return;

    try {
      await deleteStudent(id);
      Swal.fire("Deleted", "Student deleted successfully", "success");
      loadStudents();
    } catch (error) {
      const message =
        error?.response?.data?.message || "Failed to delete student";
      Swal.fire("Error", message, "error");
    }
  };

  return (
    <div>
      {!showCreateForm ? (
        <button
          className="btn btn-primary mb-3"
          onClick={() => setShowCreateForm(true)}
        >
          Create Student
        </button>
      ) : (
        <div className="border rounded p-3 mb-3">
          <StudentForm
            onSubmit={handleCreate}
            onCancel={() => setShowCreateForm(false)}
          />
        </div>
      )}

      <input
        className="form-control mb-3"
        placeholder="Global search (name, email, parent name...)"
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setPage(1);
        }}
      />

      <div
        className="table-responsive border rounded"
        style={{ height: "420px", overflowY: "auto" }}
      >
        <table className="table table-striped mb-0" style={{ width: "100%", minWidth: "1100px" }}>
          <colgroup>
            <col style={{ width: "24%" }} />
            <col style={{ width: "17%" }} />
            <col style={{ width: "24%" }} />
            <col style={{ width: "8%" }} />
            <col style={{ width: "17%" }} />
            <col style={{ width: "10%" }} />
          </colgroup>
          <thead className="table-light">
            <tr>
              <th>UUID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Age</th>
              <th>Parent Name</th>
              <th className="text-nowrap">Action</th>
            </tr>
          </thead>

          <tbody>
            {students.length === 0 ? (
              <tr>
                <td colSpan={6} className="text-center text-muted py-4">
                  No employees
                </td>
              </tr>
            ) : (
              students.map((s) => (
                <tr key={s.id}>
                  <td style={{ wordBreak: "break-all" }}>{s.id}</td>
                  <td>{s.name}</td>
                  <td style={{ wordBreak: "break-word" }}>{s.email}</td>
                  <td>{s.age}</td>
                  <td style={{ wordBreak: "break-word" }}>{s.parentName}</td>
                  <td className="text-nowrap">
                    <button
                      className="btn btn-info btn-sm me-2"
                      onClick={() => handleView(s.id)}
                    >
                      View
                    </button>

                    <button
                      className="btn btn-warning btn-sm"
                      onClick={() => handleEdit(s.id)}
                    >
                      Edit
                    </button>

                    <button
                      className="btn btn-danger btn-sm ms-2"
                      onClick={() => handleDelete(s.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="d-flex justify-content-end mt-3">
        <div className="d-flex align-items-center flex-wrap gap-3">
          <Pagination
            page={page}
            totalPages={totalPages}
            setPage={setPage}
          />

          <div className="d-flex align-items-center">
            <span className="me-3 text-muted">Total: {totalCount}</span>

            <label htmlFor="page-size" className="me-2 mb-0">
              Per page
            </label>
            <select
              id="page-size"
              className="form-select"
              style={{ maxWidth: "120px" }}
              value={limit}
              onChange={(e) => {
                setLimit(Number(e.target.value));
                setPage(1);
              }}
            >
              <option value={10}>10</option>
              <option value={50}>50</option>
              <option value={100}>100</option>
            </select>
          </div>
        </div>
      </div>

      <ViewStudentModal
        student={viewingStudent}
        onClose={() => setViewingStudent(null)}
      />

      <EditStudentModal
        student={editingStudent}
        onClose={() => setEditingStudent(null)}
        refresh={loadStudents}
      />
    </div>
  );
}

export default StudentList;
