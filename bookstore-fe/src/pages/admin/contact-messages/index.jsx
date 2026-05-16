import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAdminMessages } from "../../../_services/contact";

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

export default function AdminContactMessages() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading]   = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const data = await getAdminMessages();
      setMessages(Array.isArray(data) ? data : []);
      setLoading(false);
    };
    fetchData();
  }, []);

  const unreadCount = messages.filter((m) => !m.is_read).length;

  return (
    <section className="container-fluid py-4">
      <div className="card border-0 shadow-sm rounded-4 overflow-hidden">

        {/* Header */}
        <div className="card-body border-bottom d-flex justify-content-between align-items-center flex-wrap gap-3">
          <div>
            <h4 className="fw-bold mb-1">
              Contact Messages
              {unreadCount > 0 && (
                <span className="badge bg-danger ms-2" style={{ fontSize: "0.65rem" }}>
                  {unreadCount} baru
                </span>
              )}
            </h4>
            <p className="text-muted mb-0">Pesan masuk dari pengguna</p>
          </div>
          <span className="badge bg-secondary fs-6">{messages.length} total</span>
        </div>

        {/* Table */}
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead
              className="text-white"
              style={{ background: "linear-gradient(90deg, #0d6efd, #0b5ed7)" }}
            >
              <tr>
                <th className="py-3 px-3">No</th>
                <th className="py-3">Pengguna</th>
                <th className="py-3">Subject</th>
                <th className="py-3">Tanggal</th>
                <th className="py-3 text-center">Status</th>
                <th className="py-3 text-center">Action</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="6" className="text-center py-5">
                    <div className="spinner-border text-primary" />
                  </td>
                </tr>
              ) : messages.length > 0 ? (
                messages.map((msg, index) => (
                  <tr key={msg.id} className={!msg.is_read ? "table-warning" : ""}>

                    {/* No */}
                    <td className="px-3 fw-semibold">{index + 1}</td>

                    {/* User */}
                    <td>
                      <div className="fw-bold text-dark">
                        {msg.user?.name ?? "—"}
                      </div>
                      <small className="text-muted">{msg.user?.email ?? ""}</small>
                    </td>

                    {/* Subject */}
                    <td style={{ maxWidth: "250px" }}>
                      <p className="mb-0 text-truncate fw-semibold">{msg.subject}</p>
                      <small className="text-muted text-truncate d-block" style={{ maxWidth: "240px" }}>
                        {msg.message}
                      </small>
                    </td>

                    {/* Date */}
                    <td className="text-muted small">{formatDate(msg.created_at)}</td>

                    {/* Status */}
                    <td className="text-center">
                      <StatusBadge status={msg.status} />
                    </td>

                    {/* Action */}
                    <td className="text-center">
                      <Link
                        to={`/admin/contact-messages/${msg.id}`}
                        className="btn btn-sm btn-primary"
                      >
                        <i className="bi bi-eye me-1"></i>
                        Lihat
                      </Link>
                    </td>

                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="text-center py-5 text-muted">
                    <i className="bi bi-envelope fs-1 d-block mb-2"></i>
                    Belum ada pesan masuk
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

      </div>
    </section>
  );
}