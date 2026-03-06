import React from "react";

function ViewStudentModal({ student, onClose }) {
  if (!student) return null;

  return (
    <div className="modal show d-block" tabIndex="-1" role="dialog">
      <div className="modal-dialog" role="document">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Student Details</h5>
          </div>

          <div className="modal-body">
            <p className="mb-1"><strong>ID:</strong> {student.id}</p>
            <p className="mb-1"><strong>Name:</strong> {student.name}</p>
            <p className="mb-1"><strong>Email:</strong> {student.email}</p>
            <p className="mb-1"><strong>Age:</strong> {student.age}</p>
            <p className="mb-0"><strong>Parent Name:</strong> {student.parentName}</p>
          </div>

          <div className="modal-footer">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClose}
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ViewStudentModal;
