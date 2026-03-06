import React from "react";

function Pagination({ page, totalPages, setPage }) {

  const pages = [];

  for (let i = 1; i <= totalPages; i++) {
    pages.push(i);
  }

  return (

    <div className="d-flex align-items-center">

      {pages.map((p) => (

        <button
          key={p}
          className={`btn btn-sm ${
            p === page ? "btn-primary" : "btn-secondary"
          } me-2`}
          onClick={() => setPage(p)}
        >
          {p}
        </button>

      ))}

      <span className="ms-2 text-muted">
        Page {page} of {totalPages}
      </span>

    </div>

  );
}

export default Pagination;
