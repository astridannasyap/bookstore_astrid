import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createAuthor } from "../../../_services/author";

export default function AuthorCreate() {
  const [formData, setFormData] = useState({
    name: "",
    bio: "",
    photo: null,
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "photo") {
      setFormData({
        ...formData,
        photo: files[0],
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

      await createAuthor(payload);

      navigate("/admin/authors");
    } catch (error) {
      console.log(error);
      alert("Error Creating Author");
    }
  };

  return (
    <section className="container py-4">
      <div className="card border-0 shadow-sm rounded-4">
        <div className="card-body p-4">

          <div className="mb-4">
            <h2 className="fw-bold mb-1">
              Create Author
            </h2>

            <p className="text-muted mb-0">
              Tambahkan data author baru
            </p>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="mb-3">
              <label className="form-label fw-semibold">
                Name
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="form-control"
                placeholder="Input author name"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">
                Photo
              </label>

              <input
                type="file"
                name="photo"
                onChange={handleChange}
                accept="image/*"
                className="form-control"
              />
            </div>

            <div className="mb-4">
              <label className="form-label fw-semibold">
                Bio
              </label>

              <textarea
                name="bio"
                rows="5"
                value={formData.bio}
                onChange={handleChange}
                className="form-control"
                placeholder="Write author bio..."
              />
            </div>

            <div className="d-flex gap-2">
              <button
                type="submit"
                className="btn btn-primary"
              >
                <i className="bi bi-check-circle me-2"></i>
                Save Author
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