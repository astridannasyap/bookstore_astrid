import { Link, Outlet, useNavigate } from "react-router-dom";
import { logout, useDecodeToken } from "../_services/auth";
import { useEffect } from "react";

export default function AdminLayout() {
  const navigate = useNavigate();
  const token = localStorage.getItem("accessToken");
  const userInfo = JSON.parse(localStorage.getItem("userInfo") || "{}");
  const decodedData = useDecodeToken(token);

  useEffect(() => {
    if (!token || !decodedData || !decodedData.success) {
      navigate("/login");
      return;
    }

    if (userInfo?.role !== "admin") {
      navigate("/");
    }
  }, [token, decodedData, navigate, userInfo]);

  const handleLogout = async () => {
    if (token) {
      await logout({ token, userInfo });

      localStorage.removeItem("userInfo");
      localStorage.removeItem("accessToken");
    }

    navigate("/login");
  };

  return (
    <div className="d-flex min-vh-100 bg-light">

      {/* Sidebar */}
      <aside
        className="text-white p-3 d-flex flex-column shadow"
        style={{
          width: "280px",
          background: "linear-gradient(180deg, #0d6efd, #0b5ed7)",
        }}
      >
        {/* Logo */}
        <div className="mb-4">
          <h3 className="fw-bold">
            <i className="bi bi-book-half me-2"></i>
            BukuKita
          </h3>

          <small className="text-white opacity-75">
            Admin Panel
          </small>
        </div>

        {/* Menu */}
        <ul className="nav nav-pills flex-column gap-2">

          <li className="nav-item">
            <Link
              to="/admin"
              className="nav-link text-white"
            >
              <i className="bi bi-speedometer2 me-2"></i>
              Dashboard
            </Link>
          </li>

          <li className="nav-item">
            <Link
              to="/admin/users"
              className="nav-link text-white"
            >
              <i className="bi bi-people me-2"></i>
              User
            </Link>
          </li>

          <li className="nav-item">
            <Link
              to="/admin/books"
              className="nav-link text-white"
            >
              <i className="bi bi-book me-2"></i>
              Books
            </Link>
          </li>

          <li className="nav-item">
            <Link
              to="/admin/authors"
              className="nav-link text-white"
            >
              <i className="bi bi-people me-2"></i>
              Authors
            </Link>
          </li>

          <li className="nav-item">
            <Link
              to="/admin/genres"
              className="nav-link text-white"
            >
              <i className="bi bi-tags me-2"></i>
              Genres
            </Link>
          </li>

          <li className="nav-item">
            <Link
              to="/admin/transactions"
              className="nav-link text-white"
            >
              <i className="bi bi-wallet me-2"></i>
              transactions
            </Link>
          </li>


          <li className="nav-item">
            <Link
              to="/admin/contact-messages"
              className="nav-link text-white"
            >
              <i className="bi bi-envelope me-2"></i>
              Contact Messages
            </Link>
          </li>
        </ul>


        {/* User Card */}
        <div className="mt-auto">
          <div className="card border-0 rounded-4 bg-white bg-opacity-10 text-white">
            <div className="card-body">

              <small className="opacity-75">
                Login sebagai
              </small>

              <h6 className="fw-bold mt-1 mb-3">
                {userInfo?.name || "Admin"}
              </h6>

              <button
                onClick={handleLogout}
                className="btn btn-light w-100"
              >
                <i className="bi bi-box-arrow-right me-2"></i>
                Logout
              </button>
            </div>
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-grow-1 d-flex flex-column">

        {/* Navbar */}
        <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm px-4">
          <div className="container-fluid">

            <span className="navbar-brand fw-bold">
              Dashboard Admin
            </span>

            <div className="d-flex align-items-center gap-3">

              <i className="bi bi-bell fs-5"></i>

              <div className="d-flex align-items-center gap-2">
                <div
                  className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center"
                  style={{
                    width: 40,
                    height: 40,
                  }}
                >
                  A
                </div>

                <div>
                  <h6 className="mb-0 fw-semibold">
                    {userInfo?.name || "Admin"}
                  </h6>

                  <small className="text-muted">
                    Administrator
                  </small>
                </div>
              </div>
            </div>
          </div>
        </nav>

        {/* Content */}
        <main className="p-4 flex-grow-1">
          <Outlet />
        </main>

        {/* Footer */}
        <footer className="bg-white border-top py-3 px-4">
          <div className="d-flex justify-content-between align-items-center flex-wrap">

            <p className="mb-0 text-muted">
              © 2026 Bookstore Admin Panel
            </p>

            <p className="mb-0 text-muted">
              Made with using React & Bootstrap
            </p>

          </div>
        </footer>

      </div>
    </div>
  );
}