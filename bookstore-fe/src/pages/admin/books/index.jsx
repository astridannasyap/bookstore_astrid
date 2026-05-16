import { useEffect, useState } from "react";
import { deleteBook, getBooks } from "../../../_services/book";
import { getGenres } from "../../../_services/genre";
import { getAuthors } from "../../../_services/author";
import { Link } from "react-router-dom";

export default function AdminBooks() {

  const [books, setBooks] = useState([]);
  const [genres, setGenres] = useState([]);
  const [authors, setAuthors] = useState([]);

  useEffect(() => {

    const fetchData = async () => {

      const [booksData, genresData, authorsData] =
        await Promise.all([
          getBooks(),
          getGenres(),
          getAuthors(),
        ]);

      setBooks(booksData);
      setGenres(genresData);
      setAuthors(authorsData);
    };

    fetchData();

  }, []);

  const getGenreName = (id) => {
    const genre = genres.find(
      (genre) => genre.id === id
    );

    return genre ? genre.name : "-";
  };

  const getAuthorName = (id) => {
    const author = authors.find(
      (author) => author.id === id
    );

    return author ? author.name : "-";
  };

  const handleDelete = async (id) => {

    const confirmDelete = window.confirm(
      "Are you sure delete this book?"
    );

    if (confirmDelete) {

      await deleteBook(id);

      setBooks(
        books.filter(
          (book) => book.id !== id
        )
      );
    }
  };

  return (
    <section className="container-fluid py-4">

      <div className="card border-0 shadow-sm rounded-4">

        {/* Header */}
        <div className="card-body border-bottom d-flex justify-content-between align-items-center">

          <div>

            <h4 className="fw-bold mb-1">
              Books
            </h4>

            <p className="text-muted mb-0">
              Manage bookstore books
            </p>

          </div>

          <Link
            to="/admin/books/create"
            className="btn btn-primary"
          >
            <i className="bi bi-plus-circle me-2"></i>
            Add Book
          </Link>

        </div>

        {/* Table */}
        <div className="table-responsive">

          <table className="table align-middle mb-0">

            <thead className="table-light">
              <tr>
                <th>No</th>
                <th>Cover</th>
                <th>Title</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Genre</th>
                <th>Author</th>
                <th className="text-center">
                  Action
                </th>
              </tr>
            </thead>

            <tbody>

              {books.length > 0 ? (

                books.map((book, index) => (

                  <tr key={book.id}>

                    <td>
                      {index + 1}
                    </td>


                    {/* Photo */}
                    <td>
                      {book.cover_photo ? (
                        <img
                          src={`http://127.0.0.1:8000/storage/${book.cover_photo}`}
                          alt={book.title}
                          width="65"
                          height="65"
                          className="rounded-3 object-fit-cover border"
                        />
                      ) : (
                        <span className="text-muted">
                          No cover_photo
                        </span>
                      )}
                    </td>

                    {/* Title */}
                    <td className="fw-semibold">
                      {book.title}
                    </td>

                    {/* Price */}
                    <td>
                      Rp{" "}
                      {Number(book.price).toLocaleString(
                        "id-ID"
                      )}
                    </td>

                    {/* Stock */}
                    <td>
                      {book.stock}
                    </td>

                    {/* Genre */}
                    <td>
                      {getGenreName(book.genre_id)}
                    </td>

                    {/* Author */}
                    <td>
                      {getAuthorName(book.author_id)}
                    </td>

                    {/* Action */}
                    <td>

                      <div className="d-flex justify-content-center gap-2">

                        <Link
                          to={`/admin/books/edit/${book.id}`}
                          className="btn btn-sm btn-warning text-white"
                        >
                          <i className="bi bi-pencil-square me-1"></i>
                          Edit
                        </Link>

                        <button
                          onClick={() =>
                            handleDelete(book.id)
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
                    colSpan="8"
                    className="text-center py-4 text-muted"
                  >
                    Data tidak ditemukan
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