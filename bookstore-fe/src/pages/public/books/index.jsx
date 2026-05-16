import { useEffect, useMemo, useState } from "react";
import { getBooks } from "../../../_services/book";
import { getGenres } from "../../../_services/genre";
import { Link } from "react-router-dom";
import { bookImageStorage } from "../../../_api";

export default function Books() {
  const [books, setBooks] = useState([]);
  const [genres, setGenres] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("all");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [booksData, genresData] = await Promise.all([
          getBooks(),
          getGenres(),
        ]);

        setBooks(booksData || []);
        setGenres(genresData || []);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredBooks = useMemo(() => {
    let filtered = books;

    // FILTER GENRE
    if (selectedGenre !== "all") {
      filtered = filtered.filter(
        (book) => String(book.genre_id) === String(selectedGenre)
      );
    }

    // FILTER SEARCH
    if (normalizedQuery) {
      filtered = filtered.filter((book) => {
        const title = book.title?.toLowerCase() || "";
        const author =
          book.author?.name?.toLowerCase?.() ||
          book.author_name?.toLowerCase?.() ||
          "";

        return (
          title.includes(normalizedQuery) ||
          author.includes(normalizedQuery)
        );
      });
    }

    return filtered;
  }, [books, normalizedQuery, selectedGenre]);

  const displayedBooks =
    normalizedQuery || selectedGenre !== "all"
      ? filteredBooks
      : books.slice(0, 8);

  const formatPrice = (price) => {
    return Number(price)
      ?.toString()
      .replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  };
  
  return (
    <>
      <section
        className="py-5"
        style={{
          background:
            "linear-gradient(to bottom, #f8fbff, #ffffff)",
        }}
      >
        <div className="container py-4">

          {/* HEADER */}
          <div className="text-center mb-5">

            <h2 className="fw-bold display-5 mb-3">
              Temukan Buku Favoritmu
            </h2>

            <p
              className="text-muted mx-auto"
              style={{ maxWidth: 700 }}
            >
              Jelajahi berbagai koleksi buku terbaik
              dengan genre favorit dan penulis pilihan.
            </p>
          </div>

          {/* SEARCH */}
          <div className="row justify-content-center mb-5">
            <div className="col-lg-7">
              <div
                className="input-group shadow-sm overflow-hidden"
                style={{
                  borderRadius: "18px",
                  border: "2px solid #dbeafe",
                }}
              >
                <span
                  className="input-group-text bg-white border-0 px-4"
                >
                  <i className="bi bi-search text-primary"></i>
                </span>

                <input
                  type="search"
                  className="form-control border-0 py-3"
                  placeholder="Cari judul buku atau penulis..."
                  value={searchQuery}
                  onChange={(e) =>
                    setSearchQuery(e.target.value)
                  }
                />
              </div>
            </div>
          </div>

          {/* CATEGORY */}
          <div className="mb-5">

            <div className="d-flex flex-wrap justify-content-center gap-3">

              {/* ALL */}
              <button
                onClick={() => setSelectedGenre("all")}
                className={`btn rounded-pill px-4 py-2 fw-semibold d-flex align-items-center gap-2 ${
                  selectedGenre === "all"
                    ? "btn-primary"
                    : ""
                }`}
                style={{
                  border: "2px solid #2563eb",
                  background:
                    selectedGenre === "all"
                      ? "#2563eb"
                      : "#ffffff",
                  color:
                    selectedGenre === "all"
                      ? "#ffffff"
                      : "#2563eb",
                  transition: "0.3s",
                  boxShadow:
                    selectedGenre === "all"
                      ? "0 8px 20px rgba(37,99,235,0.25)"
                      : "none",
                }}
              >
                <i className="bi bi-grid-fill"></i>
                Semua
              </button>

              {/* GENRES */}
              {genres.map((genre) => (
                <button
                  key={genre.id}
                  onClick={() =>
                    setSelectedGenre(genre.id)
                  }
                  className={`btn rounded-pill px-4 py-2 fw-semibold d-flex align-items-center gap-2 ${
                    selectedGenre === genre.id
                      ? "btn-primary"
                      : ""
                  }`}
                  style={{
                    border: "2px solid #2563eb",
                    background:
                      selectedGenre === genre.id
                        ? "#2563eb"
                        : "#ffffff",
                    color:
                      selectedGenre === genre.id
                        ? "#ffffff"
                        : "#2563eb",
                    transition: "0.3s",
                    boxShadow:
                      selectedGenre === genre.id
                        ? "0 8px 20px rgba(37,99,235,0.25)"
                        : "none",
                  }}
                >
                  {genre.name}
                </button>
              ))}
            </div>
          </div>

          {(normalizedQuery ||
            selectedGenre !== "all") && (
            <div className="text-center mb-4">
              <p className="text-muted mb-0">
                Menampilkan{" "}
                <strong>
                  {filteredBooks.length}
                </strong>{" "}
                buku
              </p>
            </div>
          )}

          <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-4 g-4">

            {loading ? (
              <div className="col-12 text-center py-5">
                <div
                  className="spinner-border text-primary"
                  role="status"
                >
                  <span className="visually-hidden">
                    Loading...
                  </span>
                </div>
              </div>
            ) : displayedBooks.length > 0 ? (
              displayedBooks.map((book) => (
                <div key={book.id} className="col">

                  <div
                    className="card border-0 h-100 overflow-hidden"
                    style={{
                      borderRadius: "24px",
                      transition: "0.3s",
                      boxShadow:
                        "0 10px 30px rgba(0,0,0,0.06)",
                    }}
                  >

                    <div className="position-relative">

                      <Link
                        to={`/books/show/${book.id}`}
                      >
                        <img
                          src={`${bookImageStorage}/${book.cover_photo}`}
                          alt={book.title}
                          className="card-img-top"
                          style={{
                            height: 340,
                            objectFit: "cover",
                          }}
                        />
                      </Link>

                      <span
                        className="position-absolute top-0 start-0 px-3 py-2 small fw-semibold"
                        style={{
                          background: "#2563eb",
                          color: "white",
                          borderBottomRightRadius:
                            "18px",
                        }}
                      >
                        <i className="bi bi-lightning-charge-fill me-1"></i>
                        Best Seller
                      </span>
                    </div>

                    {/* BODY */}
                    <div className="card-body d-flex flex-column p-4">

                      <Link
                        to={`/books/show/${book.id}`}
                        className="text-decoration-none"
                      >
                        <h5 className="fw-bold text-dark mb-2">
                          {book.title}
                        </h5>
                      </Link>

                      <div className="d-flex align-items-center gap-1 mb-3">

                        <i className="bi bi-star-fill text-warning"></i>
                        <i className="bi bi-star-fill text-warning"></i>
                        <i className="bi bi-star-fill text-warning"></i>
                        <i className="bi bi-star-fill text-warning"></i>
                        <i className="bi bi-star-half text-warning"></i>

                        <span className="small text-muted ms-1">
                          4.8
                        </span>
                      </div>

                      <p
                        className="text-muted small mb-4"
                        style={{
                          minHeight: "70px",
                        }}
                      >
                        {book.description
                          ? `${book.description.slice(
                              0,
                              90
                            )}...`
                          : "Deskripsi buku belum tersedia."}
                      </p>

                      <div className="d-flex flex-wrap gap-2 mb-4">

                        <span
                          className="badge rounded-pill px-3 py-2"
                          style={{
                            background: "#eff6ff",
                            color: "#2563eb",
                          }}
                        >
                          <i className="bi bi-truck me-1"></i>
                          Fast Delivery
                        </span>

                        <span
                          className="badge rounded-pill px-3 py-2"
                          style={{
                            background: "#fef3c7",
                            color: "#d97706",
                          }}
                        >
                          <i className="bi bi-cash-coin me-1"></i>
                          Best Price
                        </span>
                      </div>

                      <div className="mt-auto d-flex justify-content-between align-items-center">

                        <div>
                          <small className="text-muted">
                            Harga
                          </small>

                          <h5 className="fw-bold text-primary mb-0">
                            Rp{" "}
                            {formatPrice(book.price)}
                          </h5>
                        </div>

                        <Link
                          to={`/books/show/${book.id}`}
                          className="btn btn-primary rounded-pill px-4"
                        >
                          Detail
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-12 text-center py-5">

                <div
                  className="mx-auto mb-4 d-flex align-items-center justify-content-center"
                  style={{
                    width: 90,
                    height: 90,
                    borderRadius: "50%",
                    background: "#eff6ff",
                  }}
                >
                  <i className="bi bi-search fs-1 text-primary"></i>
                </div>

                <h5 className="fw-bold">
                  Buku tidak ditemukan
                </h5>

                <p className="text-muted">
                  Coba gunakan kata kunci lain
                </p>
              </div>
            )}
          </div>

          {/* BUTTON */}
          <div className="text-center mt-5">
            <Link
              to="/books"
              className="btn btn-primary px-5 py-3 rounded-pill fw-semibold shadow-sm"
            >
              Lihat Semua Buku
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}