import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="mt-5 text-white bg-primary">

      <div className="container py-5">
        <div className="row g-5">

          <div className="col-lg-4">
            <div className="d-flex align-items-center gap-3 mb-4">
              <div
                className="d-flex align-items-center justify-content-center rounded-4 shadow bg-white bg-opacity-25"
                style={{ width: "58px", height: "58px" }}
              >
                <i className="bi bi-book-half text-white fs-3"></i>
              </div>

              <div>
                <h3 className="fw-bold text-white mb-0">BukuKita</h3>
                <small className="text-white-50">Online Book Store</small>
              </div>
            </div>

            <p className="mb-4 text-white-50 lh-lg">
              Platform toko buku online modern dengan koleksi buku terbaik,
              pengiriman cepat, dan pengalaman belanja yang nyaman untuk
              seluruh pembaca di Indonesia.
            </p>

            <div className="d-flex gap-3">
              {[
                { icon: "bi-facebook", color: "dark" },
                { icon: "bi-instagram", color: "dark" },
                { icon: "bi-twitter-x", color: "dark" },
              ].map((item, index) => (
                <a key={index} href="https://twitter.com" className="text-decoration-none">
                  <div
                    className={`rounded-circle d-flex align-items-center justify-content-center shadow bg-${item.color} text-white`}
                    style={{ width: "42px", height: "42px" }}
                  >
                    <i className={`bi ${item.icon}`}></i>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <div className="col-lg-2 col-md-6">
            <h5 className="fw-bold text-white mb-4">Menu</h5>

            <ul className="list-unstyled d-flex flex-column gap-3">
              <li>
                <Link to="/" className="text-decoration-none text-white-50">
                  <i className="bi bi-house-door me-2"></i>Beranda
                </Link>
              </li>
              <li>
                <Link to="/books" className="text-decoration-none text-white-50">
                  <i className="bi bi-book me-2"></i>Buku
                </Link>
              </li>
              <li>
                <a href="/#about" className="text-decoration-none text-white-50">
                  <i className="bi bi-info-circle me-2"></i>Tentang
                </a>
              </li>
              <li>
                <Link to="/contact" className="text-decoration-none text-white-50">
                  <i className="bi bi-envelope me-2"></i>Kontak
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-lg-3 col-md-6">
            <h5 className="fw-bold text-white mb-4">Layanan</h5>

            <ul className="list-unstyled d-flex flex-column gap-3">
              <li>
                <a href="#" className="text-decoration-none text-white-50">
                  <i className="bi bi-truck me-2"></i>Pengiriman Cepat
                </a>
              </li>
              <li>
                <a href="#" className="text-decoration-none text-white-50">
                  <i className="bi bi-arrow-repeat me-2"></i>Pengembalian Mudah
                </a>
              </li>
              <li>
                <a href="#" className="text-decoration-none text-white-50">
                  <i className="bi bi-shield-lock me-2"></i>Pembayaran Aman
                </a>
              </li>
              <li>
                <a href="#" className="text-decoration-none text-white-50">
                  <i className="bi bi-star me-2"></i>Program Loyalitas
                </a>
              </li>
            </ul>
          </div>

          <div className="col-lg-3">
            <h5 className="fw-bold text-white mb-4">Hubungi Kami</h5>

            <div className="d-flex flex-column gap-4">

              <div className="d-flex gap-3 align-items-start">
                <div
                  className="rounded-3 d-flex align-items-center justify-content-center bg-white bg-opacity-10 text-white flex-shrink-0"
                  style={{ width: "45px", height: "45px" }}
                >
                  <i className="bi bi-geo-alt-fill"></i>
                </div>
                <div>
                  <h6 className="text-white mb-1">Alamat</h6>
                  <p className="mb-0 text-white-50">Jakarta Selatan, Indonesia</p>
                </div>
              </div>

              <div className="d-flex gap-3 align-items-start">
                <div
                  className="rounded-3 d-flex align-items-center justify-content-center bg-white bg-opacity-10 text-white flex-shrink-0"
                  style={{ width: "45px", height: "45px" }}
                >
                  <i className="bi bi-envelope-fill"></i>
                </div>
                <div>
                  <h6 className="text-white mb-1">Email</h6>
                  <a href="mailto:info@bukukita.com" className="text-decoration-none text-white-50">
                    info@bukukita.com
                  </a>
                </div>
              </div>

              <div className="d-flex gap-3 align-items-start">
                <div
                  className="rounded-3 d-flex align-items-center justify-content-center bg-white bg-opacity-10 text-white flex-shrink-0"
                  style={{ width: "45px", height: "45px" }}
                >
                  <i className="bi bi-telephone-fill"></i>
                </div>
                <div>
                  <h6 className="text-white mb-1">Telepon</h6>
                  <a href="tel:+628123456789" className="text-decoration-none text-white-50">
                    +62 812-3456-7890
                  </a>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>

      <div className="border-top border-white border-opacity-25 bg-black bg-opacity-10">
        <div className="container py-4">
          <div className="row align-items-center">

            <div className="col-md-6 text-center text-md-start mb-3 mb-md-0">
              <p className="mb-0 text-white-50 small">
                © 2025{" "}
                <span className="text-white fw-semibold">BukuKita by Astrid</span>
                . All Rights Reserved.
              </p>
            </div>

            <div className="col-md-6">
              <div className="d-flex justify-content-center justify-content-md-end gap-4">
                <a href="#" className="text-decoration-none text-white-50 small">Terms</a>
                <a href="#" className="text-decoration-none text-white-50 small">Privacy</a>
                <a href="#" className="text-decoration-none text-white-50 small">Support</a>
              </div>
            </div>

          </div>
        </div>
      </div>

    </footer>
  );
}