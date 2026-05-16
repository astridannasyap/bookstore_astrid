import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getGenres } from "../../../_services/genre";
import { getAuthors } from "../../../_services/author";
import { showBook, updateBook } from "../../../_services/book";

export default function BookEdit() {

  const { id } = useParams();

  const navigate = useNavigate();

  const [genres, setGenres] = useState([]);
  const [authors, setAuthors] = useState([]);

  const [formData, setFormData] = useState({
    title: "",
    price: "",
    stock: "",
    genre_id: "",
    author_id: "",
    cover_photo: null,
    description: "",
    _method: "PUT",
  });

  useEffect(() => {
    const fetchData = async () => {

      const [genresData, authorsData, bookData] =
        await Promise.all([
          getGenres(),
          getAuthors(),
          showBook(id),
        ]);

      setGenres(genresData);
      setAuthors(authorsData);

      setFormData({
        title: bookData.title,
        price: bookData.price,
        stock: bookData.stock,
        genre_id: bookData.genre_id,
        author_id: bookData.author_id,
        cover_photo: bookData.cover_photo,
        description: bookData.description,
        _method: "PUT",
      });
    };

    fetchData();
  }, [id]);

  const handleChange = (e) => {

    const { name, value, files } = e.target;

    if (name === "cover_photo") {
      setFormData({
        ...formData,
        cover_photo: files[0],
      });
    } else {
      setFormData({
        ...formData,
        [name]: value,
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      const payload = new FormData();

      Object.keys(formData).forEach((key) => {

        if (key === "cover_photo") {

          if (formData.cover_photo instanceof File) {
            payload.append(
              "cover_photo",
              formData.cover_photo
            );
          }

        } else {

          payload.append(
            key,
            formData[key]
          );
        }
      });

      await updateBook(id, payload);

      navigate("/admin/books");

    } catch (error) {

      console.log(error);

      alert("Error update book");
    }
  };

  return (
    <section className="container-fluid py-4">

      <div className="card border-0 shadow-sm rounded-4">

        {/* Header */}
        <div className="card-body border-bottom">

          <h4 className="fw-bold mb-1">
            Edit Book
          </h4>

          <p className="text-muted mb-0">
            Update bookstore book data
          </p>

        </div>

        {/* Form */}
        <div className="card-body">

          <form onSubmit={handleSubmit}>

            <div className="row g-4">

              {/* Title */}
              <div className="col-12">
                <label className="form-label fw-semibold">
                  Book Title
                </label>

                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="Input book title"
                  required
                />
              </div>

              {/* Price */}
              <div className="col-md-6">

                <label className="form-label fw-semibold">
                  Price
                </label>

                <div className="input-group">

                  <span className="input-group-text">
                    Rp
                  </span>

                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="150000"
                    required
                  />

                </div>
              </div>

              {/* Stock */}
              <div className="col-md-6">

                <label className="form-label fw-semibold">
                  Stock
                </label>

                <input
                  type="number"
                  name="stock"
                  value={formData.stock}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="20"
                  required
                />
              </div>

              {/* Genre */}
              <div className="col-md-6">

                <label className="form-label fw-semibold">
                  Genre
                </label>

                <select
                  name="genre_id"
                  value={formData.genre_id}
                  onChange={handleChange}
                  className="form-select"
                  required
                >
                  <option value="">
                    Select Genre
                  </option>

                  {genres.map((genre) => (
                    <option
                      key={genre.id}
                      value={genre.id}
                    >
                      {genre.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Author */}
              <div className="col-md-6">

                <label className="form-label fw-semibold">
                  Author
                </label>

                <select
                  name="author_id"
                  value={formData.author_id}
                  onChange={handleChange}
                  className="form-select"
                  required
                >
                  <option value="">
                    Select Author
                  </option>

                  {authors.map((author) => (
                    <option
                      key={author.id}
                      value={author.id}
                    >
                      {author.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Cover */}
              <div className="col-12">

                <label className="form-label fw-semibold">
                  Cover Photo
                </label>

                <input
                  type="file"
                  name="cover_photo"
                  onChange={handleChange}
                  accept="image/*"
                  className="form-control"
                />
              </div>

              {/* Description */}
              <div className="col-12">

                <label className="form-label fw-semibold">
                  Description
                </label>

                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows="5"
                  className="form-control"
                  placeholder="Write description here..."
                ></textarea>
              </div>

              {/* Button */}
              <div className="col-12 d-flex gap-2">

                <button
                  type="submit"
                  className="btn btn-primary"
                >
                  <i className="bi bi-save me-2"></i>
                  Update Book
                </button>

                <button
                  type="reset"
                  className="btn btn-outline-secondary"
                >
                  Reset
                </button>

              </div>

            </div>

          </form>

        </div>
      </div>
    </section>
  );
}