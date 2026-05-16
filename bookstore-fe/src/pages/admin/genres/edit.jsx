import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { showGenre, updateGenre } from "../../../_services/genre";

export default function GenreEdit() {
  const { id } = useParams();

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    _method: "PUT",
  });

  useEffect(() => {
    const fetchData = async () => {
      const genreData = await showGenre(id);

      setFormData({
        name: genreData.name,
        description: genreData.description,
        _method: "PUT",
      });
    };

    fetchData();
  }, [id]);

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
      const payload = new FormData();

      Object.keys(formData).forEach((key) => {
        payload.append(key, formData[key]);
      });

      await updateGenre(id, payload);

      navigate("/admin/genres");
    } catch (error) {
      console.log(error);
      alert("Error update genre");
    }
  };

  return (
    <section className="container py-4">

      <div className="card border-0 shadow-sm rounded-4">
        <div className="card-body p-4">

          {/* Header */}
          <div className="mb-4">
            <h2 className="fw-bold mb-1">
              Edit Genre
            </h2>

            <p className="text-muted mb-0">
              Update genre information
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit}>

            <div className="mb-3">
              <label className="form-label fw-semibold">
                Genre Name
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="form-control"
                placeholder="Genre name"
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
                <i className="bi bi-save me-2"></i>
                Update Genre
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