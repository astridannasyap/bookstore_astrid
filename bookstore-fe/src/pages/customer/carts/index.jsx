import { useEffect, useState } from "react";
import { getCarts, removeCartItem, clearCart } from "../../../_services/cart";
import { checkoutCart, openMidtransSnap } from "../../../_services/transactions";

const bookImageStorage = `/storage`;

const formatPrice = (price) =>
  Number(price).toLocaleString("id-ID", { minimumFractionDigits: 0 });

export default function CartIndex() {
  const [carts, setCarts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [checkoutLoading, setCheckoutLoading] = useState(false);

  // FETCH CART
  const fetchCarts = async () => {
    try {
      setLoading(true);

      const data = await getCarts();

      const cartData = Array.isArray(data)
        ? data
        : Array.isArray(data.data)
        ? data.data
        : [];

      setCarts(cartData);

      // update navbar count
      window.dispatchEvent(new Event("cartUpdated"));
    } catch {
      alert("Gagal memuat keranjang.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
  const loadData = async () => {
    await fetchCarts();
  };

  loadData();
}, []);

  const total = carts.reduce(
    (acc, item) => acc + item.book.price * item.quantity,
    0
  );

  // DELETE ITEM
  const handleDelete = async (id) => {
    if (!confirm("Hapus item ini dari keranjang?")) return;

    try {
      await removeCartItem(id);

      const updatedCarts = carts.filter((c) => c.id !== id);

      setCarts(updatedCarts);

      // realtime navbar update
      window.dispatchEvent(new Event("cartUpdated"));
    } catch {
      alert("Gagal menghapus item.");
    }
  };

  // CLEAR CART
  const handleClearCart = async () => {
    if (!confirm("Kosongkan seluruh keranjang?")) return;

    try {
      await clearCart();

      setCarts([]);

      // realtime navbar update
      window.dispatchEvent(new Event("cartUpdated"));
    } catch {
      alert("Gagal mengosongkan keranjang.");
    }
  };

  // CHECKOUT
  const handleCheckout = async () => {
    try {
      setCheckoutLoading(true);

      const response = await checkoutCart();

      const snap_token =
        response?.data?.snap_token || response?.snap_token;

      if (!snap_token) {
        alert("Snap token tidak ditemukan");
        return;
      }

      openMidtransSnap(snap_token, {
        onSuccess: () => {
          alert("Pembayaran berhasil! Terima kasih.");

          setCarts([]);

          // realtime navbar update
          window.dispatchEvent(new Event("cartUpdated"));
        },

        onPending: () => {
          alert("Pembayaran sedang diproses.");
        },

        onError: () => {
          alert("Pembayaran gagal. Silakan coba lagi.");
        },

        onClose: () => {
          console.log("Popup Midtrans ditutup");
        },
      });
    } catch (err) {
      console.log(err);

      const msg =
        err.response?.data?.message ||
        "Gagal melakukan checkout.";

      alert(msg);
    } finally {
      setCheckoutLoading(false);
    }
  };

  if (loading)
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status" />
      </div>
    );

  return (
    <section
      className="py-5"
      style={{ background: "#f8fafc", minHeight: "100vh" }}
    >
      <div className="container">
        {/* HEADER */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="fw-bold mb-0">Keranjang Saya</h2>

          {carts.length > 0 && (
            <button
              onClick={handleClearCart}
              className="btn btn-danger rounded-3"
            >
              Kosongkan Keranjang
            </button>
          )}
        </div>

        {/* EMPTY */}
        {carts.length < 1 ? (
          <div className="bg-white rounded-4 shadow-sm p-5 text-center">
            <div className="display-1">🛒</div>

            <h5 className="fw-semibold mt-3">
              Keranjang masih kosong
            </h5>

            <a
              href="/books"
              className="btn btn-primary mt-3 rounded-pill px-4"
            >
              Belanja Sekarang
            </a>
          </div>
        ) : (
          <div className="row g-4">
            {/* LIST ITEM */}
            <div className="col-lg-8">
              {carts.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-4 shadow-sm p-3 mb-3"
                >
                  <div className="row align-items-center g-2">
                    {/* IMAGE */}
                    <div className="col-md-2">
                      <img
                        src={`${bookImageStorage}/${item.book.cover_photo}`}
                        alt={item.book.title}
                        className="img-fluid rounded-3"
                        style={{
                          height: "90px",
                          objectFit: "cover",
                          width: "100%",
                        }}
                      />
                    </div>

                    {/* TITLE */}
                    <div className="col-md-5">
                      <h5 className="fw-bold mb-1">
                        {item.book.title}
                      </h5>

                      <small className="text-muted">
                        {item.book.author?.name}
                      </small>
                    </div>

                    {/* QTY */}
                    <div className="col-md-2 text-center">
                      <span className="fw-semibold">
                        x{item.quantity}
                      </span>
                    </div>

                    {/* PRICE */}
                    <div className="col-md-2">
                      <span className="fw-bold text-primary">
                        Rp{" "}
                        {formatPrice(
                          item.book.price * item.quantity
                        )}
                      </span>
                    </div>

                    {/* DELETE */}
                    <div className="col-md-1 text-end">
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="btn btn-sm btn-danger rounded-3"
                      >
                        <i className="bi bi-trash"></i>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* SUMMARY */}
            <div className="col-lg-4">
              <div className="bg-white rounded-4 shadow-sm p-4">
                <h4 className="fw-bold mb-4">
                  Ringkasan Belanja
                </h4>

                <div className="d-flex justify-content-between mb-3">
                  <span>Total ({carts.length} item)</span>

                  <h5 className="fw-bold text-primary">
                    Rp {formatPrice(total)}
                  </h5>
                </div>

                <hr />

                <button
                  onClick={handleCheckout}
                  disabled={checkoutLoading}
                  className="btn btn-primary w-100 btn-lg rounded-3"
                >
                  {checkoutLoading ? (
                    <>
                      <span
                        className="spinner-border spinner-border-sm me-2"
                        role="status"
                      />
                      Memproses...
                    </>
                  ) : (
                    "Checkout"
                  )}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}