import { useEffect, useState } from "react";
import { getMyMessages, sendContactMessage } from "../../_services/contact";
import { Link } from "react-router-dom";

const ADMIN_WA = import.meta.env.VITE_ADMIN_WA;

const formatDate = (dateStr) =>
  new Date(dateStr).toLocaleString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

const StatusBadge = ({ status }) => {
  const config = {
    pending: { cls: "bg-warning text-dark", label: "Menunggu" },
    read:    { cls: "bg-info text-dark",    label: "Dibaca"   },
    replied: { cls: "bg-success",           label: "Dibalas"  },
  };
  const { cls, label } = config[status] || { cls: "bg-secondary", label: status };
  return <span className={`badge ${cls}`}>{label}</span>;
};

const WAButton = ({ subject }) => {
  const text = encodeURIComponent(
    `Halo Admin BukuKita 👋\n\nSaya ingin melanjutkan diskusi mengenai:\n"${subject}"\n\nMohon bantuannya, terima kasih!`
  );
  const url = `https://wa.me/${ADMIN_WA}?text=${text}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="btn btn-success btn-sm d-inline-flex align-items-center gap-2 mt-2"
    >
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
        <path d="M13.601 2.326A7.85 7.85 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.9 7.9 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.9 7.9 0 0 0 13.6 2.326zM7.994 14.521a6.6 6.6 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.56 6.56 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592m3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.73.73 0 0 0-.529.247c-.182.198-.691.677-.691 1.654s.71 1.916.81 2.049c.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232"/>
      </svg>
      Lanjut Chat di WhatsApp
    </a>
  );
};

const MessageCard = ({ item }) => {
  const hasReply = !!item.admin_reply;

  return (
    <div className="col-12">
      <div className="card border-0 shadow-sm">
        <div className="card-body">

          <div className="d-flex justify-content-between align-items-start gap-3 mb-3">
            <div>
              <h6 className="fw-bold mb-1">{item.subject}</h6>
              <p className="mb-0 text-muted small">{formatDate(item.created_at)}</p>
            </div>
            <StatusBadge status={item.status} />
          </div>

          <div className="p-3 rounded mb-3" style={{ backgroundColor: "#f8f9fa" }}>
            <p className="mb-0 small text-muted fw-semibold mb-1">Pesan kamu:</p>
            <p className="mb-0">{item.message}</p>
          </div>

          {hasReply ? (
            <div
              className="p-3 rounded mb-3 border-start border-4 border-success"
              style={{ backgroundColor: "#f0fdf4" }}
            >
              <p className="mb-1 small fw-semibold text-success">
                Balasan Admin
                {item.replied_at && (
                  <span className="text-muted fw-normal ms-2">
                    · {formatDate(item.replied_at)}
                  </span>
                )}
              </p>
              <p className="mb-0">{item.admin_reply}</p>
              {ADMIN_WA && <WAButton subject={item.subject} />}
            </div>
          ) : (
            <div className="d-flex align-items-center gap-2 text-muted small">
              <div
                className="spinner-border spinner-border-sm"
                role="status"
                style={{ width: "12px", height: "12px" }}
              />
              Menunggu balasan dari admin...
            </div>
          )}

          <div className="mt-3">
            <span className={`badge ${item.is_read ? "bg-success" : "bg-secondary"}`}>
              {item.is_read ? "Sudah dibaca" : "Belum dibaca"}
            </span>
          </div>

        </div>
      </div>
    </div>
  );
};

const GuestContact = () => (
  <section className="bg-light py-5">
    <div className="container">
      <div className="row g-4">

        <div className="col-lg-4">
          <div className="bg-primary text-white p-4 p-lg-5 rounded-4 h-100 shadow-sm">
            <h3 className="fw-bold mb-3">Hubungi Kami</h3>
            <p className="opacity-75 small">
              Kami siap membantu kamu seputar pembelian, pengiriman, dan pertanyaan lainnya.
            </p>

            <hr className="border-light opacity-25 my-4" />

            <div className="d-flex flex-column gap-4">

              <div className="d-flex gap-3 align-items-start">
                <div
                  className="rounded-3 d-flex align-items-center justify-content-center bg-white bg-opacity-10 flex-shrink-0"
                  style={{ width: "45px", height: "45px" }}
                >
                  <i className="bi bi-geo-alt-fill text-white"></i>
                </div>
                <div>
                  <p className="fw-semibold mb-0 small">Alamat</p>
                  <p className="opacity-75 small mb-0">Jakarta Selatan, Indonesia</p>
                </div>
              </div>

              <div className="d-flex gap-3 align-items-start">
                <div
                  className="rounded-3 d-flex align-items-center justify-content-center bg-white bg-opacity-10 flex-shrink-0"
                  style={{ width: "45px", height: "45px" }}
                >
                  <i className="bi bi-envelope-fill text-white"></i>
                </div>
                <div>
                  <p className="fw-semibold mb-0 small">Email</p>
                  <a href="mailto:info@bukukita.com" className="opacity-75 small text-white">
                    info@bukukita.com
                  </a>
                </div>
              </div>

              <div className="d-flex gap-3 align-items-start">
                <div
                  className="rounded-3 d-flex align-items-center justify-content-center bg-white bg-opacity-10 flex-shrink-0"
                  style={{ width: "45px", height: "45px" }}
                >
                  <i className="bi bi-telephone-fill text-white"></i>
                </div>
                <div>
                  <p className="fw-semibold mb-0 small">Telepon</p>
                  <a href="tel:+628123456789" className="opacity-75 small text-white">
                    +62 812-3456-7890
                  </a>
                </div>
              </div>

            </div>
          </div>
        </div>

        <div className="col-lg-8 d-flex flex-column gap-4">

          <div className="card border-0 shadow-sm rounded-4">
            <div className="card-body p-4 p-lg-5 text-center">

              <div
                className="mx-auto mb-4 d-flex align-items-center justify-content-center rounded-circle bg-primary bg-opacity-10"
                style={{ width: "72px", height: "72px" }}
              >
                <i className="bi bi-chat-dots-fill text-primary fs-3"></i>
              </div>

              <h5 className="fw-bold mb-2">Mau chat langsung ke admin?</h5>
              <p className="text-muted mb-4">
                Login dulu untuk bisa kirim pesan, pantau balasan, dan lanjut diskusi via WhatsApp.
              </p>

              <div className="d-flex justify-content-center gap-3">
                <Link to="/login" className="btn btn-primary px-4 rounded-pill fw-semibold">
                  <i className="bi bi-box-arrow-in-right me-2"></i>
                  Login Sekarang
                </Link>
                <Link to="/register" className="btn btn-outline-primary px-4 rounded-pill fw-semibold">
                  Daftar Gratis
                </Link>
              </div>

            </div>
          </div>

          <div className="card border-0 shadow-sm rounded-4">
            <div className="card-body p-4">
              <h6 className="fw-bold mb-3">
                <i className="bi bi-clock me-2 text-primary"></i>
                Jam Operasional
              </h6>
              <div className="d-flex flex-column gap-2 small text-muted">
                <div className="d-flex justify-content-between">
                  <span>Senin – Jumat</span>
                  <span className="fw-semibold text-dark">08.00 – 17.00 WIB</span>
                </div>
                <div className="d-flex justify-content-between">
                  <span>Sabtu</span>
                  <span className="fw-semibold text-dark">08.00 – 13.00 WIB</span>
                </div>
                <div className="d-flex justify-content-between">
                  <span>Minggu & Hari Libur</span>
                  <span className="fw-semibold text-danger">Tutup</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  </section>
);

const AuthContact = () => {
  const [subject, setSubject]       = useState("");
  const [message, setMessage]       = useState("");
  const [messages, setMessages]     = useState([]);
  const [loading, setLoading]       = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError]           = useState(null);
  const [success, setSuccess]       = useState(null);

  const fetchMessages = async () => {
    try {
      const data = await getMyMessages();
      setMessages(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err?.response?.data?.message || "Gagal memuat pesan. Coba lagi.");
    } finally {
      setLoading(false);
    }
  };

 useEffect(() => {
    const loadMessages = async () => {
      try {
        const data = await getMyMessages();
        setMessages(Array.isArray(data) ? data : []);
      } catch (err) {
        setError(err?.response?.data?.message || "Gagal memuat pesan. Coba lagi.");
      } finally {
        setLoading(false);
      }
    };
    loadMessages();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (!subject.trim() || !message.trim()) {
      setError("Subject dan pesan harus diisi.");
      return;
    }

    setSubmitting(true);
    try {
      await sendContactMessage({ subject, message });
      setSuccess("Pesan berhasil dikirim ke admin.");
      setSubject("");
      setMessage("");
      await fetchMessages();
    } catch (err) {
      setError(err?.response?.data?.message || "Gagal mengirim pesan. Coba lagi.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="bg-light py-5">
      <div className="container">
        <div className="row g-4">

          <div className="col-lg-4">
            <div className="bg-primary text-white p-4 p-lg-5 rounded-4 h-100 shadow-sm">
              <h3 className="fw-bold mb-3">Kontak Admin</h3>
              <p className="opacity-75 small">
                Kirim pesan dan pantau balasannya langsung di sini tanpa ribet.
              </p>

              <hr className="border-light opacity-25 my-4" />

              <p className="fw-semibold mb-3 small">Alur</p>
              <div className="d-flex flex-column gap-3 small">
                {[
                  "Tulis subject & pesan",
                  "Admin membaca pesan",
                  "Balasan muncul di sini",
                  "Lanjut via WhatsApp (opsional)",
                ].map((text, i) => (
                  <div key={i} className="d-flex gap-2">
                    <span>•</span>
                    <span className="opacity-75">{text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="col-lg-8">

            <div className="card border-0 shadow-sm rounded-4 mb-4">
              <div className="card-body p-4">
                <h4 className="fw-bold mb-1">Kirim Pesan</h4>
                <p className="text-muted small mb-4">Admin akan membalas pesanmu secepatnya.</p>

                {error && <div className="alert alert-danger">{error}</div>}
                {success && <div className="alert alert-success">{success}</div>}

                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Subject pesan"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                    />
                  </div>
                  <div className="mb-3">
                    <textarea
                      className="form-control"
                      rows="4"
                      placeholder="Tulis pesanmu..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                    />
                  </div>
                  <button
                    type="submit"
                    className="btn btn-primary px-4"
                    disabled={submitting}
                  >
                    {submitting ? "Mengirim..." : "Kirim Pesan"}
                  </button>
                </form>
              </div>
            </div>

            <div className="card border-0 shadow-sm rounded-4">
              <div className="card-body p-4">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <div>
                    <h5 className="fw-bold mb-0">Pesan Saya</h5>
                    <small className="text-muted">Riwayat pesan</small>
                  </div>
                  <span className="badge bg-secondary">{messages.length}</span>
                </div>

                {loading ? (
                  <div className="text-center py-4">
                    <div className="spinner-border text-primary" />
                  </div>
                ) : messages.length === 0 ? (
                  <div className="alert alert-info mb-0">Belum ada pesan.</div>
                ) : (
                  <div className="d-flex flex-column gap-3">
                    {messages.map((item) => (
                      <MessageCard key={item.id} item={item} />
                    ))}
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default function Contact() {
  const token = localStorage.getItem("accessToken");
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));
  const isCustomer = token && userInfo && userInfo.role !== "admin";

  return isCustomer ? <AuthContact /> : <GuestContact />;
}