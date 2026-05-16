import { useEffect, useState } from "react";
import { getAuthors, deleteAuthor } from "../../../_services/author";
import { Link } from "react-router-dom";

export default function AdminAuthors() {
  const [authors, setAuthors] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const data = await getAuthors();
      setAuthors(data);
    };

    fetchData();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure delete this author?"
    );

    if (confirmDelete) {
      await deleteAuthor(id);

      setAuthors(
        authors.filter((author) => author.id !== id)
      );
    }
  };

  return (
    <section className="container-fluid py-4">

      {/* Card */}
      <div className="card border-0 shadow-sm rounded-4 overflow-hidden">

        {/* Header */}
        <div className="card-body border-bottom d-flex justify-content-between align-items-center flex-wrap gap-3">

          <div>
            <h4 className="fw-bold mb-1">
              Authors
            </h4>

            <p className="text-muted mb-0">
              Manage author data
            </p>
          </div>

          <Link
            to="/admin/authors/create"
            className="btn btn-primary"
          >
            <i className="bi bi-plus-circle me-2"></i>
            Add Author
          </Link>
        </div>

        {/* Table */}
        <div className="table-responsive">

          <table className="table table-hover align-middle mb-0">

            {/* Table Head */}
            <thead
              className="text-white"
              style={{
                background:
                  "linear-gradient(90deg, #0d6efd, #0b5ed7)",
              }}
            >
              <tr>
                <th className="py-3 px-3">No</th>
                <th className="py-3">Author</th>
                <th className="py-3">Photo</th>
                <th className="py-3">Bio</th>
                <th className="py-3 text-center">
                  Action
                </th>
              </tr>
            </thead>

            {/* Table Body */}
            <tbody>
              {authors.length > 0 ? (
                authors.map((author, index) => (
                  <tr key={author.id}>

                    {/* No */}
                    <td className="px-3 fw-semibold">
                      {index + 1}
                    </td>

                    {/* Name */}
                    <td>
                      <div className="fw-bold text-dark">
                        {author.name}
                      </div>
                    </td>

                    {/* Photo */}
                    <td>
                      {author.photo ? (
                        <img
                          src={`http://127.0.0.1:8000/storage/${author.photo}`}
                          alt={author.name}
                          width="65"
                          height="65"
                          className="rounded-3 object-fit-cover border"
                        />
                      ) : (
                        <span className="text-muted">
                          No Photo
                        </span>
                      )}
                    </td>

                    {/* Bio */}
                    <td style={{ maxWidth: "350px" }}>
                      <p className="text-muted mb-0 text-truncate">
                        {author.bio}
                      </p>
                    </td>

                    {/* Action */}
                    <td className="text-center">

                      <div className="d-flex justify-content-center gap-2">

                        {/* Edit */}
                        <Link
                          to={`/admin/authors/edit/${author.id}`}
                          className="btn btn-sm btn-warning text-white"
                        >
                          <i className="bi bi-pencil-square me-1"></i>
                          Edit
                        </Link>

                        {/* Delete */}
                        <button
                          onClick={() =>
                            handleDelete(author.id)
                          }
                          className="btn btn-sm btn-danger"
                        >
                          <i className="bi bi-trash me-1"></i>
                          Delete
                        </button>

                      </div>

                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="5"
                    className="text-center py-5 text-muted"
                  >
                    <i className="bi bi-database fs-1 d-block mb-2"></i>

                    Data author tidak ditemukan
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>
      </div>
    </section>
  );
}