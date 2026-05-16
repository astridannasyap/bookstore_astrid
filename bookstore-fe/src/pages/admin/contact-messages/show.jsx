import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  getAdminMessageDetail,
  replyContactMessage,
} from "../../../_services/contact";

const StatusBadge = ({ status }) => {
  const config = {
    pending: { cls: "bg-warning text-dark", label: "Pending" },
    read:    { cls: "bg-info text-dark",    label: "Dibaca"  },
    replied: { cls: "bg-success",           label: "Dibalas" },
  };
  const { cls, label } = config[status] ?? { cls: "bg-secondary", label: status };
  return <span className={`badge ${cls}`}>{label}</span>;
};

const formatDate = (dateStr) =>
  new Date(dateStr).toLocaleString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

export default function AdminContactMessageShow() {
  const { id }       = useParams();
  const navigate     = useNavigate();

  const [msg, setMsg]           = useState(null);
  const [loading, setLoading]   = useState(true);
  const [reply, setReply]       = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError]       = useState(null);
  const [success, setSuccess]   = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      const data = await getAdminMessageDetail(id);
      setMsg(data);
      setLoading(false);
    };
    fetchData();
  }, [id]);

  const handleReply = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (!reply.trim()) {
      setError("Balasan tidak boleh kosong.");
      return;
    }

    setSubmitting(true);
    try {
      await replyContactMessage(id, reply);
      setSuccess("Balasan berhasil dikirim.");
      setReply("");
      // Refresh data
      const updated = await getAdminMessageDetail(id);
      setMsg(updated);
    } catch (err) {
      setError(err?.response?.data?.message ?? "Gagal mengirim balasan.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <section className="container py-5 text-center">
        <div className="spinner-border text-primary" />
      </section>
    );
  }

  if (!msg) {
    return (
      <section className="container py-5 text-center text-muted">
        <i className="bi bi-exclamation-circle fs-1 d-block mb-2"></i>
        Pesan tidak ditemukan.
      </section>
    );
  }

  return (
    <section className="container py-4">

      {/* Back button */}
      <button
        onClick={() => navigate("/admin/contact-messages")}
        className="btn btn-outline-secondary btn-sm mb-4"
      >
        <i className="bi bi-arrow-left me-1"></i>
        Kembali
      </button>

      <div className="row g-4">

        {/* ── Kolom kiri: detail pesan ── */}
        <div className="col-lg-7">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-body p-4">

              {/* Header */}
              <div className="d-flex justify-content-between align-items-start gap-3 mb-4">
                <div>
                  <h5 className="fw-bold mb-1">{msg.subject}</h5>
                  <small className="text-muted">{formatDate(msg.created_at)}</small>
                </div>
                <StatusBadge status={msg.status} />
              </div>

              {/* Info pengirim */}
              <div className="d-flex align-items-center gap-3 mb-4 p-3 rounded-3" style={{ backgroundColor: "#f8f9fa" }}>
                <div
                  className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center fw-bold flex-shrink-0"
                  style={{ width: 42, height: 42, fontSize: "1rem" }}
                >
                  {msg.user?.name?.[0]?.toUpperCase() ?? "?"}
                </div>
                <div>
                  <div className="fw-semibold">{msg.user?.name ?? "—"}</div>
                  <div className="text-muted small">{msg.user?.email ?? "—"}</div>
                </div>
                <span className={`badge ms-auto ${msg.is_read ? "bg-success" : "bg-secondary"}`}>
                  {msg.is_read ? "Sudah dibaca" : "Belum dibaca"}
                </span>
              </div>

              {/* Isi pesan */}
              <div className="p-3 rounded-3 mb-4" style={{ backgroundColor: "#f0f4ff", border: "1px solid #d0dcff" }}>
                <p className="small fw-semibold text-primary mb-2">Pesan dari pengguna:</p>
                <p className="mb-0" style={{ lineHeight: 1.7 }}>{msg.message}</p>
              </div>

              {/* Balasan admin (kalau sudah ada) */}
              {msg.admin_reply && (
                <div className="p-3 rounded-3 border-start border-4 border-success" style={{ backgroundColor: "#f0fdf4" }}>
                  <p className="small fw-semibold text-success mb-1">
                    Balasan Admin
                    {msg.replied_at && (
                      <span className="text-muted fw-normal ms-2">· {formatDate(msg.replied_at)}</span>
                    )}
                  </p>
                  <p className="mb-0" style={{ lineHeight: 1.7 }}>{msg.admin_reply}</p>
                </div>
              )}

            </div>
          </div>
        </div>

        {/* ── Kolom kanan: form reply ── */}
        <div className="col-lg-5">
          <div className="card border-0 shadow-sm rounded-4">
            <div className="card-body p-4">

              <h5 className="fw-bold mb-1">
                {msg.admin_reply ? "Edit Balasan" : "Kirim Balasan"}
              </h5>
              <p className="text-muted small mb-4">
                {msg.admin_reply
                  ? "Balasan sebelumnya sudah terkirim. Kamu bisa mengirim ulang."
                  : "Tulis balasan untuk pesan ini."}
              </p>

              {error   && <div className="alert alert-danger py-2 small">{error}</div>}
              {success && <div className="alert alert-success py-2 small">{success}</div>}

              <form onSubmit={handleReply}>
                <div className="mb-3">
                  <label className="form-label fw-semibold">Balasan Admin</label>
                  <textarea
                    rows="6"
                    className="form-control"
                    placeholder="Tulis balasan..."
                    value={reply}
                    onChange={(e) => setReply(e.target.value)}
                  />
                </div>

                <div className="d-flex gap-2">
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={submitting}
                  >
                    {submitting ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" />
                        Mengirim...
                      </>
                    ) : (
                      <>
                        <i className="bi bi-send me-2"></i>
                        Kirim Balasan
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={() => setReply("")}
                  >
                    Reset
                  </button>
                </div>
              </form>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
}