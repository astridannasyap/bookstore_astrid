import { useEffect, useState } from "react";
import { getGenres, deleteGenre } from "../../../_services/genre";
import { Link } from "react-router-dom";

export default function AdminGenres() {
  const [genres, setGenres] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const data = await getGenres();
      setGenres(data);
    };

    fetchData();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure delete this genre?"
    );

    if (confirmDelete) {
      await deleteGenre(id);

      setGenres(
        genres.filter((genre) => genre.id !== id)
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
              Kategori Genres
            </h4>

            <p className="text-muted mb-0">
              Manage kategori genre
            </p>
          </div>

          <Link
            to="/admin/genres/create"
            className="btn btn-primary"
          >
            <i className="bi bi-plus-circle me-2"></i>
            Add Kategori
          </Link>
        </div>

        {/* Table */}
        <div className="table-responsive">

          <table className="table table-hover align-middle mb-0">

            {/* Head */}
            <thead
              className="text-white"
              style={{
                background:
                  "linear-gradient(90deg, #0d6efd, #0b5ed7)",
              }}
            >
              <tr>
                <th className="py-3 px-3">No</th>
                <th className="py-3">Genre Name</th>
                <th className="py-3">Description</th>
                <th className="py-3 text-center">
                  Action
                </th>
              </tr>
            </thead>

            {/* Body */}
            <tbody>
              {genres.length > 0 ? (
                genres.map((genre, index) => (
                  <tr key={genre.id}>

                    {/* No */}
                    <td className="px-3 fw-semibold">
                      {index + 1}
                    </td>

                    {/* Name */}
                    <td>
                      <div className="fw-bold text-dark">
                        {genre.name}
                      </div>
                    </td>

                    {/* Description */}
                    <td style={{ maxWidth: "400px" }}>
                      <p className="text-muted mb-0 text-truncate">
                        {genre.description}
                      </p>
                    </td>

                    {/* Action */}
                    <td className="text-center">

                      <div className="d-flex justify-content-center gap-2">

                        {/* Edit */}
                        <Link
                          to={`/admin/genres/edit/${genre.id}`}
                          className="btn btn-sm btn-warning text-white"
                        >
                          <i className="bi bi-pencil-square me-1"></i>
                          Edit
                        </Link>

                        {/* Delete */}
                        <button
                          onClick={() =>
                            handleDelete(genre.id)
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
                    colSpan="4"
                    className="text-center py-5 text-muted"
                  >
                    <i className="bi bi-database fs-1 d-block mb-2"></i>

                    Data genre tidak ditemukan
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