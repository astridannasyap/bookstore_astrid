import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createGenre } from "../../../_services/genre";

export default function GenreCreate() {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await createGenre(formData);

      navigate("/admin/genres");
    } catch (error) {
      console.log(error);
      alert("Error Creating Genre");
    }
  };

  return (
    <section className="container py-4">

      <div className="card border-0 shadow-sm rounded-4">
        <div className="card-body p-4">

          {/* Header */}
          <div className="mb-4">
            <h2 className="fw-bold mb-1">
              Create Kategori
            </h2>

            <p className="text-muted mb-0">
              Tambahkan Kategori baru
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit}>

            <div className="mb-3">
              <label className="form-label fw-semibold">
                Kategori Name
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="form-control"
                placeholder="Input genre name"
                required
              />
            </div>

            <div className="mb-4">
              <label className="form-label fw-semibold">
                Description
              </label>

              <textarea
                name="description"
                rows="5"
                value={formData.description}
                onChange={handleChange}
                className="form-control"
                placeholder="Write genre description..."
              />
            </div>

            {/* Button */}
            <div className="d-flex gap-2">

              <button
                type="submit"
                className="btn btn-primary"
              >
                <i className="bi bi-check-circle me-2"></i>
                Save Genre
              </button>

              <button
                type="reset"
                className="btn btn-outline-secondary"
              >
                Reset
              </button>

            </div>
          </form>
        </div>
      </div>
    </section>
  );
}