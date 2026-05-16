import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { showAuthor, updateAuthor } from "../../../_services/author";

export default function AuthorEdit() {
  const { id } = useParams();

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    bio: "",
    photo: null,
    _method: "PUT",
  });

  useEffect(() => {
    const fetchData = async () => {
      const authorData = await showAuthor(id);

      setFormData({
        name: authorData.name,
        bio: authorData.bio,
        photo: authorData.photo,
        _method: "PUT",
      });
    };

    fetchData();
  }, [id]);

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

      Object.keys(formData).forEach((key) => {
        if (key === "photo") {
          if (formData.photo instanceof File) {
            payload.append("photo", formData.photo);
          }
        } else {
          payload.append(key, formData[key]);
        }
      });

      await updateAuthor(id, payload);

      navigate("/admin/authors");
    } catch (error) {
      console.log(error);
      alert("Error update author");
    }
  };

  return (
    <section className="container py-4">
      <div className="card border-0 shadow-sm rounded-4">
        <div className="card-body p-4">

          <div className="mb-4">
            <h2 className="fw-bold mb-1">
              Edit Author
            </h2>

            <p className="text-muted mb-0">
              Update author information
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
                placeholder="Author name"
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
                <i className="bi bi-save me-2"></i>
                Update Author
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