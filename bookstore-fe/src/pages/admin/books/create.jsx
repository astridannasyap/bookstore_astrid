import { useEffect, useState } from "react";
import { getGenres } from "../../../_services/genre";
import { getAuthors } from "../../../_services/author";
import { useNavigate } from "react-router-dom";
import { createBook } from "../../../_services/book";

export default function BookCreate() {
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
  });

  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      const [genresData, authorsData] = await Promise.all([
        getGenres(),
        getAuthors(),
      ]);

      setGenres(genresData);
      setAuthors(authorsData);
    };

    fetchData();
  }, []);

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

      for (const key in formData) {
        payload.append(key, formData[key]);
      }

      await createBook(payload);

      navigate("/admin/books");
    } catch (error) {
      console.log(error);
      alert("Error creating book");
    }
  };

  return (
    <section className="container-fluid py-4">

      <div className="card border-0 shadow-sm rounded-4">

        {/* Header */}
        <div className="card-body border-bottom">
          <h4 className="fw-bold mb-1">
            Create New Book
          </h4>

          <p className="text-muted mb-0">
            Add new book data to bookstore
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
                  required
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
                  Save Book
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