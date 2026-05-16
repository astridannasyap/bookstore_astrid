import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { getBooks } from "../../_services/book";
import { getAuthors } from "../../_services/author";
import { getGenres } from "../../_services/genre";
import { getMessages } from "../../_services/message";

export default function Dashboard() {
  const [books, setBooks] = useState([]);
  const [authors, setAuthors] = useState([]);
  const [genres, setGenres] = useState([]);
  const [messages, setMessages] = useState([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [
          booksData,
          authorsData,
          genresData,
          messagesData,
        ] = await Promise.all([
          getBooks(),
          getAuthors(),
          getGenres(),
          getMessages(),
        ]);

        setBooks(booksData);
        setAuthors(authorsData);
        setGenres(genresData);
        setMessages(messagesData);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <section className="container-fluid py-4">
        <div className="card border-0 shadow-sm rounded-4">
          <div className="card-body p-5 text-center">
            <div
              className="spinner-border text-primary mb-3"
              role="status"
            ></div>

            <h5 className="fw-semibold">
              Loading Dashboard...
            </h5>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="container-fluid py-4">

      {/* Header */}
      <div className="row mb-4">
        <div className="col-12">

          <div className="card border-0 shadow-sm bg-primary text-white rounded-4">
            <div className="card-body p-4">

              <h1 className="fw-bold mb-2">
                Dashboard Admin
              </h1>

              <p className="mb-0 opacity-75">
                Selamat datang di panel admin BukuKita.
                Kelola data buku, penulis, genre,
                dan pesan customer dengan mudah.
              </p>

            </div>
          </div>

        </div>
      </div>

      {/* Statistik */}
      <div className="row g-4">

        {/* Total Buku */}
        <div className="col-md-3">
          <div className="card border-0 shadow-sm rounded-4 h-100">

            <div className="card-body d-flex align-items-center gap-3 p-4">

              <div
                className="bg-primary bg-opacity-10 text-primary rounded-circle d-flex align-items-center justify-content-center"
                style={{
                  width: 65,
                  height: 65,
                }}
              >
                <i className="bi bi-book fs-3"></i>
              </div>

              <div>
                <h6 className="text-muted mb-1">
                  Total Buku
                </h6>

                <h2 className="fw-bold mb-0">
                  {books.length}
                </h2>

                <small className="text-muted">
                  Buku tersedia
                </small>
              </div>

            </div>

          </div>
        </div>

        {/* Total Penulis */}
        <div className="col-md-3">
          <div className="card border-0 shadow-sm rounded-4 h-100">

            <div className="card-body d-flex align-items-center gap-3 p-4">

              <div
                className="bg-success bg-opacity-10 text-success rounded-circle d-flex align-items-center justify-content-center"
                style={{
                  width: 65,
                  height: 65,
                }}
              >
                <i className="bi bi-people fs-3"></i>
              </div>

              <div>
                <h6 className="text-muted mb-1">
                  Total Penulis
                </h6>

                <h2 className="fw-bold mb-0">
                  {authors.length}
                </h2>

                <small className="text-muted">
                  Penulis terdaftar
                </small>
              </div>

            </div>

          </div>
        </div>

        {/* Total Genre */}
        <div className="col-md-3">
          <div className="card border-0 shadow-sm rounded-4 h-100">

            <div className="card-body d-flex align-items-center gap-3 p-4">

              <div
                className="bg-warning bg-opacity-10 text-warning rounded-circle d-flex align-items-center justify-content-center"
                style={{
                  width: 65,
                  height: 65,
                }}
              >
                <i className="bi bi-tags fs-3"></i>
              </div>

              <div>
                <h6 className="text-muted mb-1">
                  Total Genre
                </h6>

                <h2 className="fw-bold mb-0">
                  {genres.length}
                </h2>

                <small className="text-muted">
                  Genre tersedia
                </small>
              </div>

            </div>

          </div>
        </div>

        {/* Total Pesan */}
        <div className="col-md-3">
          <div className="card border-0 shadow-sm rounded-4 h-100">

            <div className="card-body d-flex align-items-center gap-3 p-4">

              <div
                className="bg-danger bg-opacity-10 text-danger rounded-circle d-flex align-items-center justify-content-center"
                style={{
                  width: 65,
                  height: 65,
                }}
              >
                <i className="bi bi-envelope fs-3"></i>
              </div>

              <div>
                <h6 className="text-muted mb-1">
                  Total Pesan
                </h6>

                <h2 className="fw-bold mb-0">
                  {messages.length}
                </h2>

                <small className="text-muted">
                  Pesan customer
                </small>
              </div>

            </div>

          </div>
        </div>

      </div>

      {/* Content */}
      <div className="row mt-4">

        {/* Pesan Terbaru */}
        <div className="col-lg-8">

          <div className="card border-0 shadow-sm rounded-4 h-100">

            <div className="card-body p-4">

              <div className="d-flex justify-content-between align-items-center mb-4">

                <div>
                  <h5 className="fw-bold mb-1">
                    Pesan Terbaru
                  </h5>

                  <p className="text-muted mb-0">
                    Pesan terbaru dari customer
                  </p>
                </div>

                <Link
                  to="/admin/messages"
                  className="btn btn-primary btn-sm"
                >
                  Lihat Semua
                </Link>

              </div>

              {messages.length > 0 ? (
                messages.slice(0, 5).map((message, index) => (
                  <div
                    key={message.id}
                    className={`d-flex justify-content-between align-items-start py-3 ${
                      index !== 4 ? "border-bottom" : ""
                    }`}
                  >

                    <div className="d-flex gap-3">

                      <div
                        className={`rounded-circle d-flex align-items-center justify-content-center ${
                          message.is_read
                            ? "bg-light text-secondary"
                            : "bg-primary bg-opacity-10 text-primary"
                        }`}
                        style={{
                          width: 55,
                          height: 55,
                          minWidth: 55,
                        }}
                      >
                        <i className="bi bi-envelope fs-4"></i>
                      </div>

                      <div>

                        <div className="d-flex align-items-center gap-2 mb-1">

                          <h6 className="mb-0 fw-semibold">
                            {message.subject}
                          </h6>

                          {!message.is_read && (
                            <span className="badge bg-danger">
                              Baru
                            </span>
                          )}

                        </div>

                        <p
                          className="text-muted mb-1"
                          style={{
                            maxWidth: "500px",
                          }}
                        >
                          {message.message.length > 80
                            ? message.message.substring(0, 80) + "..."
                            : message.message}
                        </p>

                        <small className="text-muted">
                          {message.user?.name || "Customer"} •{" "}
                          {new Date(
                            message.created_at
                          ).toLocaleDateString("id-ID")}
                        </small>

                      </div>

                    </div>

                    <span
                      className={`badge ${
                        message.status === "pending"
                          ? "bg-warning text-dark"
                          : message.status === "resolved"
                          ? "bg-success"
                          : "bg-secondary"
                      }`}
                    >
                      {message.status}
                    </span>

                  </div>
                ))
              ) : (
                <div className="text-center py-5">

                  <i className="bi bi-envelope fs-1 text-muted"></i>

                  <h6 className="mt-3 text-muted">
                    Belum ada pesan masuk
                  </h6>

                </div>
              )}

            </div>

          </div>

        </div>

        {/* Quick Menu */}
        <div className="col-lg-4 mt-4 mt-lg-0">

          <div className="card border-0 shadow-sm rounded-4">

            <div className="card-body p-4">

              <h5 className="fw-bold mb-4">
                Quick Menu
              </h5>

              <Link
                to="/admin/books/create"
                className="btn btn-primary w-100 mb-3"
              >
                <i className="bi bi-plus-circle me-2"></i>
                Tambah Buku
              </Link>

              <Link
                to="/admin/authors/create"
                className="btn btn-success w-100 mb-3"
              >
                <i className="bi bi-person-plus me-2"></i>
                Tambah Penulis
              </Link>

              <Link
                to="/admin/genres/create"
                className="btn btn-warning text-white w-100 mb-3"
              >
                <i className="bi bi-tags me-2"></i>
                Tambah Genre
              </Link>

              <Link
                to="/admin/messages"
                className="btn btn-danger w-100"
              >
                <i className="bi bi-envelope me-2"></i>
                Lihat Pesan
              </Link>

            </div>

          </div>

          {/* Statistik Tambahan */}
          <div className="card border-0 shadow-sm rounded-4 mt-4">

            <div className="card-body p-4">

              <h5 className="fw-bold mb-4">
                Statistik
              </h5>

              <div className="mb-3">
                <small className="text-muted">
                  Total Semua Data
                </small>

                <h3 className="fw-bold text-primary">
                  {books.length +
                    authors.length +
                    genres.length +
                    messages.length}
                </h3>
              </div>

              <div
                className="progress mb-2"
                style={{ height: "10px" }}
              >
                <div
                  className="progress-bar"
                  style={{ width: "100%" }}
                ></div>
              </div>

              <small className="text-muted">
                Sistem berjalan normal
              </small>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}