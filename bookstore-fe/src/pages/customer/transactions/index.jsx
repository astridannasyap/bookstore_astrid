import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getMyTransactions } from "../../../_services/transactions";

const bookImageStorage = `/storage`;

const formatPrice = (price) =>
  Number(price).toLocaleString("id-ID", {
    minimumFractionDigits: 0,
  });

const formatDate = (dateStr) =>
  new Date(dateStr).toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

const getStatusBadge = (status) => {
  switch (status) {
    case "paid":
      return "bg-success";
    case "pending":
      return "bg-warning text-dark";
    case "failed":
      return "bg-danger";
    case "expired":
      return "bg-secondary";
    default:
      return "bg-light text-dark";
  }
};

const getStatusText = (status) => {
  switch (status) {
    case "paid":
      return "Berhasil";
    case "pending":
      return "Menunggu Pembayaran";
    case "failed":
      return "Gagal";
    case "expired":
      return "Kadaluarsa";
    default:
      return status;
  }
};

export default function TransactionIndex() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const data = await getMyTransactions();
        setTransactions(data);
      } catch (err) {
        setError(
          err.response?.data?.message || "Gagal memuat transaksi."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchTransactions();
  }, []);

  return (
    <section className="bg-light min-vh-100 py-5">
      <div className="container">

        {/* HEADER */}
        <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
          <div>
            <h2 className="fw-bold mb-1">Riwayat Transaksi</h2>
            <p className="text-muted mb-0">
              Semua transaksi pembelian buku
            </p>
          </div>

          {!loading && transactions.length > 0 && (
            <span className="badge bg-primary rounded-pill px-4 py-3 fs-6">
              {transactions.length} transaksi
            </span>
          )}
        </div>

        {/* LOADING */}
        {loading && (
          <div className="text-center py-5">
            <div
              className="spinner-border text-primary"
              role="status"
              style={{ width: "3rem", height: "3rem" }}
            />

            <p className="text-muted mt-3">
              Memuat transaksi...
            </p>
          </div>
        )}

        {/* ERROR */}
        {!loading && error && (
          <div className="card border-0 shadow-sm rounded-5 text-center p-5">
            <div className="display-1">⚠️</div>

            <h3 className="fw-bold mt-3">
              Terjadi Kesalahan
            </h3>

            <p className="text-muted">{error}</p>

            <div className="mt-3">
              <Link
                to="/login"
                className="btn btn-primary rounded-pill px-4 py-2"
              >
                Masuk ulang
              </Link>
            </div>
          </div>
        )}

        {/* EMPTY */}
        {!loading && !error && transactions.length === 0 && (
          <div className="card border-0 shadow-sm rounded-5 text-center p-5">
            <div className="display-1">🛒</div>

            <h3 className="fw-bold mt-3">
              Belum Ada Transaksi
            </h3>

            <p className="text-muted">
              Kamu belum membeli buku apa pun.
            </p>

            <div className="mt-3">
              <Link
                to="/books"
                className="btn btn-primary rounded-pill px-4 py-2"
              >
                Belanja Sekarang
              </Link>
            </div>
          </div>
        )}

        {/* LIST */}
        {!loading && !error && transactions.length > 0 && (
          <div className="d-flex flex-column gap-4">

            {transactions.map((trx) => {

              const cartItems = (() => {
                try {
                  return Array.isArray(trx.cart_items)
                    ? trx.cart_items
                    : JSON.parse(trx.cart_items || "[]");
                } catch {
                  return [];
                }
              })();

              return (
                <div
                  key={trx.id}
                  className="card border-0 shadow-sm rounded-5 overflow-hidden"
                >

                  {/* CARD HEADER */}
                  <div className="card-header bg-body-tertiary border-0 px-4 py-3">
                    <div className="d-flex justify-content-between align-items-center flex-wrap gap-2">

                      <div className="d-flex align-items-center gap-2 flex-wrap">

                        <span className="badge bg-primary rounded-pill px-3 py-2">
                          #{trx.order_number}
                        </span>

                        <small className="text-secondary">
                          {formatDate(trx.created_at)}
                        </small>

                        {trx.payment_method === "manual" && (
                          <span className="badge bg-info rounded-pill px-2 py-1">
                            Manual
                          </span>
                        )}
                      </div>

                      <span
                        className={`badge rounded-pill px-3 py-2 ${getStatusBadge(
                          trx.payment_status
                        )}`}
                      >
                        {getStatusText(trx.payment_status)}
                      </span>

                    </div>
                  </div>

                  {/* CARD BODY */}
                  <div className="card-body p-4">

                    {cartItems.length > 0 ? (
                      <>
                        {cartItems.map((item, idx) => (
                          <div
                            key={idx}
                            className={`row align-items-center gy-4 ${idx !== cartItems.length - 1
                                ? "border-bottom pb-4 mb-4"
                                : ""
                              }`}
                          >

                            {/* IMAGE */}
                            <div className="col-md-auto text-center">
                              <img
                                src={
                                  item.cover_photo
                                    ? `${bookImageStorage}/${item.cover_photo}`
                                    : "https://placehold.co/110x150?text=No+Image"
                                }
                                alt={item.title}
                                className="rounded-4 shadow"
                                style={{
                                  width: "110px",
                                  height: "150px",
                                  objectFit: "cover",
                                }}
                              />
                            </div>

                            {/* INFO */}
                            <div className="col">
                              <small className="text-uppercase text-secondary fw-semibold">
                                Buku
                              </small>

                              <h4 className="fw-bold mt-2 mb-3">
                                {item.title}
                              </h4>

                              <div className="d-flex align-items-center flex-wrap gap-2">
                                <span className="badge text-bg-light border px-3 py-2 rounded-pill fs-6">
                                  Rp {formatPrice(item.price)}
                                </span>

                                <span className="text-muted">×</span>

                                <span className="badge bg-secondary-subtle text-dark px-3 py-2 rounded-pill fs-6">
                                  {item.quantity} item
                                </span>
                              </div>
                            </div>

                            {/* SUBTOTAL */}
                            <div className="col-md-auto text-md-end">
                              <small className="text-secondary d-block mb-1">
                                Subtotal
                              </small>

                              <h5 className="fw-bold text-primary mb-0">
                                Rp {formatPrice(item.subtotal)}
                              </h5>
                            </div>

                          </div>
                        ))}

                        {/* TOTAL */}
                        <div className="text-end mt-4 pt-3 border-top">
                          <small className="text-secondary d-block mb-1">
                            Total Pembayaran
                          </small>

                          <h3 className="fw-bold text-primary mb-0">
                            Rp {formatPrice(trx.total_amount)}
                          </h3>
                        </div>
                      </>
                    ) : (
                      <div className="row align-items-center gy-4">

                        {/* IMAGE */}
                        <div className="col-md-auto text-center">
                          {trx.book && (
                            <img
                              src={`${bookImageStorage}/${trx.book.cover_photo}`}
                              alt={trx.book.title}
                              className="rounded-4 shadow"
                              style={{
                                width: "110px",
                                height: "150px",
                                objectFit: "cover",
                              }}
                            />
                          )}
                        </div>

                        {/* INFO */}
                        <div className="col">
                          <small className="text-uppercase text-secondary fw-semibold">
                            Buku
                          </small>

                          <h4 className="fw-bold mt-2 mb-3">
                            {trx.book?.title ??
                              "Buku tidak ditemukan"}
                          </h4>

                          <div className="d-flex align-items-center flex-wrap gap-2">
                            <span className="badge text-bg-light border px-3 py-2 rounded-pill fs-6">
                              Rp {formatPrice(trx.book?.price ?? 0)}
                            </span>

                            <span className="text-muted">×</span>

                            <span className="badge bg-secondary-subtle text-dark px-3 py-2 rounded-pill fs-6">
                              {trx.book?.price
                                ? Math.round(
                                  trx.total_amount /
                                  trx.book.price
                                )
                                : "-"}{" "}
                              item
                            </span>
                          </div>
                        </div>

                        {/* TOTAL */}
                        <div className="col-md-auto text-md-end">
                          <small className="text-secondary d-block mb-1">
                            Total Pembayaran
                          </small>

                          <h3 className="fw-bold text-primary mb-0">
                            Rp {formatPrice(trx.total_amount)}
                          </h3>
                        </div>

                      </div>
                    )}

                  </div>
                </div>
              );
            })}

          </div>
        )}
      </div>
    </section>
  );
}