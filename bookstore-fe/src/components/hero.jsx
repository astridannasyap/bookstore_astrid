export default function Hero() {
  return (
    <>
      <section className="bg-light py-5">
        <div className="container py-5">
          <div className="row justify-content-center text-center">
            <div className="col-lg-10">
              {/* Badge */}
              <div className="d-inline-flex align-items-center bg-white rounded-pill shadow-sm px-3 py-2 mb-4">
                <span className="badge bg-primary rounded-pill me-2">New</span>
                <span className="text-muted small fw-semibold">
                  Koleksi buku terbaru sudah tersedia!
                </span>
                <i className="bi bi-arrow-right ms-2 text-primary"></i>
              </div>

              {/* Main Heading */}
              <h1 className="display-3 fw-bold text-dark mb-4">
                Temukan Buku Impianmu di <span className="text-primary">Buku Kita</span>
              </h1>

              {/* Subheading */}
              <p className="lead text-muted mb-5 px-md-5">
                Kami menyediakan ribuan koleksi buku berkualitas dengan harga terjangkau. 
                Dari novel, komik, hingga buku pendidikan, semua ada di sini untuk memenuhi kebutuhan literasimu.
              </p>

              {/* Featured Badges */}
              <div className="mb-5">
                <p className="text-uppercase text-muted small fw-semibold mb-3">
                  Dipercaya Oleh
                </p>
                <div className="row justify-content-center g-4">
                  <div className="col-6 col-md-3">
                    <div className="bg-white rounded p-3 shadow-sm h-100 d-flex align-items-center justify-content-center">
                      <div className="text-center">
                        <i className="bi bi-people-fill fs-1 text-primary mb-2"></i>
                        <h5 className="mb-0 fw-bold text-dark">10,000+</h5>
                        <small className="text-muted">Pembaca</small>
                      </div>
                    </div>
                  </div>
                  <div className="col-6 col-md-3">
                    <div className="bg-white rounded p-3 shadow-sm h-100 d-flex align-items-center justify-content-center">
                      <div className="text-center">
                        <i className="bi bi-book-fill fs-1 text-primary mb-2"></i>
                        <h5 className="mb-0 fw-bold text-dark">5,000+</h5>
                        <small className="text-muted">Koleksi Buku</small>
                      </div>
                    </div>
                  </div>
                  <div className="col-6 col-md-3">
                    <div className="bg-white rounded p-3 shadow-sm h-100 d-flex align-items-center justify-content-center">
                      <div className="text-center">
                        <i className="bi bi-star-fill fs-1 text-warning mb-2"></i>
                        <h5 className="mb-0 fw-bold text-dark">4.8/5</h5>
                        <small className="text-muted">Rating</small>
                      </div>
                    </div>
                  </div>
                  <div className="col-6 col-md-3">
                    <div className="bg-white rounded p-3 shadow-sm h-100 d-flex align-items-center justify-content-center">
                      <div className="text-center">
                        <i className="bi bi-truck fs-1 text-success mb-2"></i>
                        <h5 className="mb-0 fw-bold text-dark">24 Jam</h5>
                        <small className="text-muted">Pengiriman</small>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="d-flex gap-3 justify-content-center flex-wrap">
                <a href="/books" className="btn btn-primary btn-lg px-4 py-2 shadow">
                  <i className="bi bi-book me-2"></i>
                  Jelajahi Buku
                </a>
                <a href="#about" className="btn btn-outline-primary btn-lg px-4 py-2">
                  <i className="bi bi-info-circle me-2"></i>
                  Tentang Kami
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="py-5">
        <div className="container">
          <div className="row align-items-center g-5">
            {/* Left Content */}
            <div className="col-lg-6">
              <div className="pe-lg-5">
                <h2 className="display-5 fw-bold text-dark mb-4">
                  Tentang <span className="text-primary">Buku Kita</span>
                </h2>
                <p className="lead text-muted mb-4">
                  Buku Kita adalah platform e-commerce buku terpercaya yang didirikan dengan visi 
                  untuk mendemokratisasi akses terhadap pengetahuan dan literasi di Indonesia.
                </p>
                <p className="text-muted mb-4">
                  Sejak berdiri pada tahun 2020, kami telah berkomitmen untuk menyediakan koleksi 
                  buku berkualitas tinggi dengan harga yang terjangkau. Kami bekerja sama dengan 
                  penerbit terkemuka dan penulis lokal untuk menghadirkan berbagai genre buku 
                  yang dapat memenuhi kebutuhan pembaca dari berbagai kalangan.
                </p>

                {/* Mission Points */}
                <div className="row g-3 mb-4">
                  <div className="col-md-6">
                    <div className="d-flex align-items-start">
                      <i className="bi bi-check-circle-fill text-primary me-3 mt-1"></i>
                      <div>
                        <h6 className="fw-bold text-dark mb-1">Kualitas Terjamin</h6>
                        <small className="text-muted">Setiap buku melalui proses kurasi ketat</small>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="d-flex align-items-start">
                      <i className="bi bi-check-circle-fill text-primary me-3 mt-1"></i>
                      <div>
                        <h6 className="fw-bold text-dark mb-1">Harga Terjangkau</h6>
                        <small className="text-muted">Diskon hingga 50% untuk buku tertentu</small>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="d-flex align-items-start">
                      <i className="bi bi-check-circle-fill text-primary me-3 mt-1"></i>
                      <div>
                        <h6 className="fw-bold text-dark mb-1">Pengiriman Cepat</h6>
                        <small className="text-muted">Layanan 24 jam ke seluruh Indonesia</small>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="d-flex align-items-start">
                      <i className="bi bi-check-circle-fill text-primary me-3 mt-1"></i>
                      <div>
                        <h6 className="fw-bold text-dark mb-1">Layanan Pelanggan</h6>
                        <small className="text-muted">Support 24/7 untuk membantu Anda</small>
                      </div>
                    </div>
                  </div>
                </div>

                <a href="/books" className="btn btn-primary px-4 py-2">
                  <i className="bi bi-shop me-2"></i>
                  Mulai Belanja
                </a>
              </div>
            </div>

            {/* Right Image/Stats */}
            <div className="col-lg-6">
              <div className="position-relative">
                {/* Main Image */}
                <div className="rounded-3 overflow-hidden shadow-sm mb-4" style={{minHeight: '300px'}}>
                  <img 
                    src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=600&h=400&fit=crop" 
                    alt="Koleksi Buku Kami"
                    className="img-fluid w-100 h-100 object-cover"
                    style={{objectFit: 'cover', minHeight: '300px'}}
                  />
                </div>

                {/* Stats Cards */}
                <div className="row g-3">
                  <div className="col-6">
                    <div className="bg-primary text-white rounded-3 p-3 text-center">
                      <h3 className="mb-1 fw-bold">2020</h3>
                      <small>Berdiri Sejak</small>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="bg-success text-white rounded-3 p-3 text-center">
                      <h3 className="mb-1 fw-bold">50+</h3>
                      <small>Mitra Penerbit</small>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="bg-warning text-white rounded-3 p-3 text-center">
                      <h3 className="mb-1 fw-bold">100K+</h3>
                      <small>Buku Terjual</small>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="bg-info text-white rounded-3 p-3 text-center">
                      <h3 className="mb-1 fw-bold">4.8</h3>
                      <small>Rating Rata-rata</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}