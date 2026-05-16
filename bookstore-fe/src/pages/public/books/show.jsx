import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { addToCart } from "../../../_services/cart";
import { buyNow, openMidtransSnap } from "../../../_services/transactions";

const bookImageStorage = "/storage";

const formatPrice = (price) =>
  Number(price).toLocaleString("id-ID", { minimumFractionDigits: 0 });

export default function BookShow() {
  const { id } = useParams();
  const [book, setBook]               = useState(null);
  const [loading, setLoading]         = useState(true);
  const [quantity, setQuantity]       = useState(1);
  const [buyLoading, setBuyLoading]   = useState(false);
  const [cartLoading, setCartLoading] = useState(false);

  useEffect(() => {
  const fetchBook = async () => {
    try {
      const res = await axios.get(`/api/books/${id}`);
      // Sesuaikan dengan struktur response API kamu
      setBook(res.data.data ?? res.data); // ← tambah .data di sini
    } catch {
      setBook(null);
    } finally {
      setLoading(false);
    }
  };
  fetchBook();
}, [id]);

  const handleAddToCart = async () => {
    try {
      setCartLoading(true);
      await addToCart(book.id, quantity);

     window.dispatchEvent(new Event("cartUpdated"));
      alert("Buku berhasil ditambahkan ke keranjang!");
    } catch (err) {
      alert(err.response?.data?.message || "Gagal menambahkan ke keranjang.");
    } finally {
      setCartLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setBuyLoading(true);
      const { snap_token } = await buyNow(book.id, quantity);
      openMidtransSnap(snap_token, {
        onSuccess: () => alert("Pembayaran berhasil! Terima kasih."),
        onPending: () => alert("Pembayaran sedang diproses."),
        onError:   () => alert("Pembayaran gagal. Silakan coba lagi."),
      });
    } catch (err) {
      alert(err.response?.data?.message || "Gagal memproses pembelian.");
    } finally {
      setBuyLoading(false);
    }
  };

  if (loading)
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status" />
      </div>
    );

  if (!book)
    return (
      <div className="text-center py-5 text-danger">Buku tidak ditemukan.</div>
    );

  return (
    <>
      <section className="py-5" style={{ background: "#f8fafc", minHeight: "100vh" }}>
        <div className="container">
          <div className="mb-4">
            <small className="text-muted">
              Home / Buku /{" "}
              <span className="fw-semibold text-dark">{book.title}</span>
            </small>
          </div>

          <div className="row g-5 align-items-start">
            {/* Cover */}
            <div className="col-lg-5">
              <div className="bg-white rounded-4 shadow-sm p-4 position-sticky" style={{ top: "100px" }}>
                <img
                  src={`${bookImageStorage}/${book.cover_photo}`}
                  alt={book.title}
                  className="img-fluid rounded-4"
                  style={{ width: "100%", height: "650px", objectFit: "cover" }}
                />
              </div>
            </div>

            {/* Detail */}
            <div className="col-lg-7">
              <div className="bg-white rounded-4 shadow-sm p-4 p-lg-5">
                <div className="d-flex flex-wrap gap-2 mb-3">
                  <span className="badge bg-primary-subtle text-primary px-3 py-2 rounded-pill">Best Seller</span>
                  <span className="badge bg-success-subtle text-success px-3 py-2 rounded-pill">Ready Stock</span>
                </div>

                <h1 className="fw-bold text-dark mb-3">{book.title}</h1>

                <div className="d-flex align-items-center gap-3 mb-4">
                  <div className="d-flex align-items-center gap-1">
                    {[1,2,3,4,5].map((s) => (
                      <i key={s} className="bi bi-star-fill text-warning"></i>
                    ))}
                  </div>
                  <span className="text-muted">5.0 Rating</span>
                  <span className="text-muted">• 345 Reviews</span>
                </div>

                <div className="mb-4">
                  <h2 className="fw-bold text-primary display-6 mb-0">
                    Rp {formatPrice(book.price)}
                  </h2>
                  <small className="text-success">
                    <i className="bi bi-check-circle-fill me-1"></i>
                    Harga terbaik hari ini
                  </small>
                </div>

                <div className="row g-3 mb-4">
                  <div className="col-md-6">
                    <div className="border rounded-4 p-3 h-100">
                      <small className="text-muted d-block mb-1">Penulis</small>
                      <h6 className="fw-semibold mb-0">{book.author?.name || "-"}</h6>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="border rounded-4 p-3 h-100">
                      <small className="text-muted d-block mb-1">Genre</small>
                      <h6 className="fw-semibold mb-0">{book.genre?.name || "-"}</h6>
                    </div>
                  </div>
                </div>

                <div className="mb-5">
                  <h5 className="fw-bold mb-3">Deskripsi Buku</h5>
                  <p className="text-muted mb-0" style={{ lineHeight: "1.9" }}>
                    {book.description || "Deskripsi buku belum tersedia."}
                  </p>
                </div>

                <form onSubmit={handleSubmit}>
                  <div className="row g-3 align-items-end">
                    <div className="col-md-3">
                      <label className="form-label fw-semibold">Jumlah</label>
                      <input
                        type="number"
                        min={1}
                        max={book.stock}
                        value={quantity}
                        onChange={(e) => setQuantity(Number(e.target.value))}
                        className="form-control form-control-lg rounded-3"
                      />
                    </div>
                    <div className="col-md-4">
                      <button
                        type="button"
                        onClick={handleAddToCart}
                        disabled={cartLoading || book.stock < 1}
                        className="btn btn-outline-primary btn-lg w-100 rounded-3 fw-semibold"
                      >
                        {cartLoading ? (
                          <span className="spinner-border spinner-border-sm" role="status" />
                        ) : (
                          <><i className="bi bi-cart-plus me-2"></i>Keranjang</>
                        )}
                      </button>
                    </div>
                    <div className="col-md-5">
                      <button
                        type="submit"
                        disabled={buyLoading || book.stock < 1}
                        className="btn btn-primary btn-lg w-100 rounded-3 fw-semibold shadow-sm"
                      >
                        {buyLoading ? (
                          <><span className="spinner-border spinner-border-sm me-2" role="status" />Memproses...</>
                        ) : (
                          <><i className="bi bi-bag-check-fill me-2"></i>Beli Sekarang</>
                        )}
                      </button>
                    </div>
                  </div>
                </form>

                <div className="row g-3 mt-4">
                  {[
                    { icon: "bi-truck", color: "text-primary", title: "Fast Delivery", desc: "Pengiriman cepat seluruh Indonesia" },
                    { icon: "bi-shield-check", color: "text-success", title: "Aman", desc: "Transaksi aman & terpercaya" },
                    { icon: "bi-patch-check", color: "text-warning", title: "Original", desc: "Buku original berkualitas" },
                  ].map((item) => (
                    <div className="col-md-4" key={item.title}>
                      <div className="border rounded-4 p-3 text-center h-100">
                        <i className={`bi ${item.icon} fs-3 ${item.color}`}></i>
                        <h6 className="fw-semibold mt-3">{item.title}</h6>
                        <small className="text-muted">{item.desc}</small>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}