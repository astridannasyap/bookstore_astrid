import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login, useDecodeToken } from "../../_services/auth";

export default function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const token = localStorage.getItem('accessToken')
  const decodedData = useDecodeToken(token)

  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData({
      ...formData,
      [name]: value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      const response = await login(formData)

       localStorage.setItem('accessToken', response.token)
       localStorage.setItem('userInfo', JSON.stringify(response.user))

       return navigate(response.user.role === 'admin' ? '/admin' : '/')

     
    } catch (error) {
      setError(error?.response?.data?.message)
    } finally {
      setLoading(false)
    }   

  }

  useEffect(() => {
    if (token && decodedData && decodedData.success) {
      navigate("/admin")
    }
  }, [token, decodedData, navigate])

  return (
    <>
      <section className="bg-light py-5">
        <div className="container">
          <div className="row justify-content-center align-items-center min-vh-100">
            <div className="col-md-6 col-lg-5">
              <div className="card border-0 shadow-lg">
                <div className="card-body p-5">
                  <div className="text-center mb-4">
                    <div className="mb-3">
                      <i className="bi bi-person-circle text-primary" style={{ fontSize: '4rem' }}></i>
                    </div>
                    <h1 className="h3 fw-bold text-dark mb-3">Masuk ke Akun Anda</h1>
                    <p className="text-muted">Selamat datang kembali! Silakan masuk untuk melanjutkan.</p>
                  </div>

                  {error && (
                    <div className="alert alert-danger" role="alert">
                      <i className="bi bi-exclamation-triangle-fill me-2"></i>
                      {error}
                    </div>
                  )}

                  <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                      <label htmlFor="email" className="form-label fw-semibold text-dark">
                        Email
                      </label>
                      <input
                        type="email"
                        name="email"
                        id="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="form-control form-control-lg"
                        placeholder="nama@email.com"
                        required
                      />
                    </div>

                    <div className="mb-3">
                      <label htmlFor="password" className="form-label fw-semibold text-dark">
                        Kata Sandi
                      </label>
                      <input
                        type="password"
                        name="password"
                        id="password"
                        value={formData.password}
                        onChange={handleChange}
                        className="form-control form-control-lg"
                        placeholder="••••••••"
                        required
                      />
                    </div>

                    <div className="mb-4">
                      <div className="form-check">
                        <input
                          id="terms"
                          type="checkbox"
                          className="form-check-input"
                          required
                        />
                        <label htmlFor="terms" className="form-check-label text-muted">
                          Saya menerima{" "}
                          <a href="#" className="text-primary text-decoration-none fw-semibold">
                            Syarat dan Ketentuan
                          </a>
                        </label>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="btn btn-primary btn-lg w-100 mb-3"
                      disabled={loading}
                    >
                      {loading ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                          Sedang Masuk...
                        </>
                      ) : (
                        'Masuk'
                      )}
                    </button>

                    <div className="text-center">
                      <p className="text-muted mb-0">
                        Belum punya akun?{" "}
                        <Link to="/register" className="text-primary text-decoration-none fw-semibold">
                          Daftar sekarang
                        </Link>
                      </p>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
