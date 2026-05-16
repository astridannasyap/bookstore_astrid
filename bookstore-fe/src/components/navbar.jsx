import { Link, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { logout } from "../_services/auth";
import { getCarts } from "../_services/cart";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const [cartCount, setCartCount] = useState(0);

  const token = localStorage.getItem("accessToken");
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));

  const isCustomer = token && userInfo && userInfo.role !== "admin";

  useEffect(() => {
    const fetchCartCount = async () => {
      try {
        if (!token) return;
        const res = await getCarts();
        const carts = Array.isArray(res) ? res : (res.data ?? []);
        const totalItems = carts.reduce((acc, item) => acc + item.quantity, 0);
        setCartCount(totalItems);
      } catch (error) {
        console.log(error);
      }
    };

    fetchCartCount();

    window.addEventListener("cartUpdated", fetchCartCount);
    return () => window.removeEventListener("cartUpdated", fetchCartCount);
  }, [token]);

  // Scroll ke #about setiap kali location berubah
  useEffect(() => {
    if (location.hash === "#about") {
      const el = document.getElementById("about");
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: "smooth" }), 100);
      }
    }
  }, [location]);

  const handleLogout = async () => {
    if (token) {
      await logout({ token, userInfo });
      localStorage.removeItem("userInfo");
      localStorage.removeItem("accessToken");
    }
    navigate("/");
  };

  const isActive = (path) => {
    return location.pathname === path
      ? "nav-link fw-semibold text-primary"
      : "nav-link text-dark fw-medium";
  };

  return (
    <nav
      className="navbar navbar-expand-lg bg-white sticky-top py-3"
      style={{
        borderBottom: "1px solid #e5e7eb",
        backdropFilter: "blur(10px)",
      }}
    >
      <div className="container">
        {/* Logo */}
        <Link
          to="/"
          className="navbar-brand fw-bold d-flex align-items-center gap-2"
        >
          <div
            className="d-flex align-items-center justify-content-center rounded-4 shadow-sm"
            style={{
              width: "46px",
              height: "46px",
              background: "linear-gradient(135deg, #2563eb, #4f46e5)",
            }}
          >
            <i className="bi bi-book-half text-white fs-5"></i>
          </div>

          <div>
            <h5 className="mb-0 fw-bold text-dark">BukuKita</h5>
            <small className="text-muted">Online Book Store</small>
          </div>
        </Link>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggler border-0 shadow-none"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarMenu"
        >
          <i className="bi bi-list fs-2 text-primary"></i>
        </button>

        {/* Menu */}
        <div className="collapse navbar-collapse" id="navbarMenu">
          {/* Nav Links */}
          <ul className="navbar-nav mx-auto align-items-lg-center gap-lg-2">
            <li className="nav-item">
              <Link
                to="/"
                className={`nav-link fw-medium ${
                  location.pathname === "/" && location.hash !== "#about"
                    ? "text-primary fw-semibold"
                    : "text-dark"
                }`}
              >
                Beranda
              </Link>
            </li>

            <li className="nav-item">
              <Link
                to="/#about"
                className={`nav-link fw-medium ${
                  location.hash === "#about"
                    ? "text-primary fw-semibold"
                    : "text-dark"
                }`}
              >
                Tentang
              </Link>
            </li>

            <li className="nav-item">
              <Link to="/books" className={isActive("/books")}>
                Buku
              </Link>
            </li>

            <li className="nav-item">
              <Link to="/contact" className={isActive("/contact")}>
                Kontak
              </Link>
            </li>

            {isCustomer && (
              <li className="nav-item">
                <Link to="/transactions" className={isActive("/transactions")}>
                  Riwayat Pembelian
                </Link>
              </li>
            )}
          </ul>

          {/* Right Side */}
          <div className="d-flex align-items-center gap-3 mt-3 mt-lg-0">
            {/* Cart */}
            {isCustomer && (
              <Link
                to="/cart"
                className="btn position-relative d-flex align-items-center justify-content-center"
                style={{
                  width: "45px",
                  height: "45px",
                  border: "1px solid #dbeafe",
                  background: "#eff6ff",
                  color: "#2563eb",
                  borderRadius: "14px",
                }}
              >
                <i className="bi bi-cart3 fs-5"></i>
                {cartCount > 0 && (
                  <span
                    className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
                    style={{ fontSize: "10px" }}
                  >
                    {cartCount}
                  </span>
                )}
              </Link>
            )}

            {/* User */}
            {token && userInfo ? (
              <>
                <div
                  className="d-flex align-items-center gap-2 px-3 py-2 rounded-pill"
                  style={{
                    background: "#f8fafc",
                    border: "1px solid #e2e8f0",
                  }}
                >
                  <div
                    className="rounded-circle d-flex align-items-center justify-content-center"
                    style={{
                      width: "38px",
                      height: "38px",
                      background: "linear-gradient(135deg, #2563eb, #4f46e5)",
                    }}
                  >
                    <i className="bi bi-person-fill text-white"></i>
                  </div>

                  <div className="d-none d-md-block">
                    <small
                      className="d-block lh-1"
                      style={{ fontSize: "11px", color: "#94a3b8" }}
                    >
                      Welcome
                    </small>
                    <span
                      className="fw-semibold"
                      style={{ fontSize: "14px", color: "#0f172a" }}
                    >
                      {userInfo.name}
                    </span>
                  </div>
                </div>

                <button
                  onClick={handleLogout}
                  className="btn btn-danger text-white rounded-4 px-4 fw-semibold"
                  style={{ height: "45px", border: "none" }}
                >
                  <i className="bi bi-box-arrow-right me-2"></i>
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="btn btn-outline-primary rounded-4 px-4 fw-semibold d-flex align-items-center justify-content-center"
                  style={{
                    height: "45px",
                    transition: "0.3s",
                  }}
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  className="btn btn-primary rounded-4 px-4 fw-semibold d-flex align-items-center justify-content-center shadow-sm"
                  style={{
                    height: "45px",
                    transition: "0.3s",
                  }}
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
