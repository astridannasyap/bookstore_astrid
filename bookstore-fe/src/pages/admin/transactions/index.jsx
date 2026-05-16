import { useEffect, useState } from "react";
import { getAdminTransactions } from "../../../_services/transactions";

export default function AdminTransactions() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

useEffect(() => {
  const fetchData = async () => {
    try {
      const res = await getAdminTransactions();

      console.log(res);

      setTransactions(
        Array.isArray(res)
          ? res
          : (res.data ?? [])
      );

    } catch (error) {
      console.log("ERROR:", error.response?.data || error);
    } finally {
      setLoading(false);
    }
  };

  fetchData();
}, []);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(price);
  };

  const getStatusBadge = (status) => {
    const badges = {
      pending: "bg-warning text-dark",
      paid: "bg-success",
      failed: "bg-danger",
      expired: "bg-secondary",
    };
    return badges[status] || "bg-secondary";
  };

  const parseCartItems = (cartItems) => {
    try {
      const items = Array.isArray(cartItems)
        ? cartItems
        : JSON.parse(cartItems || "[]");
      return items;
    } catch {
      return [];
    }
  };

  const filteredTransactions = transactions.filter((trx) => {
    if (filter === "all") return true;
    return trx.payment_status === filter;
  });

  const stats = {
    all: transactions.length,
    pending: transactions.filter((t) => t.payment_status === "pending").length,
    paid: transactions.filter((t) => t.payment_status === "paid").length,
    failed: transactions.filter((t) => t.payment_status === "failed").length,
    totalRevenue: transactions
      .filter((t) => t.payment_status === "paid")
      .reduce((sum, t) => sum + parseFloat(t.total_amount), 0),
  };

  return (
    <section className="bg-light min-vh-100 py-5">
      <div className="container-fluid px-4">
        {/* HEADER */}
        <div className="mb-4">
          <h2 className="fw-bold mb-1">Semua Transaksi</h2>
          <p className="text-muted mb-0">Kelola semua transaksi pelanggan</p>
        </div>

        {/* STATS CARDS */}
        <div className="row g-3 mb-4">
          <div className="col-md-3">
            <div className="card border-0 shadow-sm rounded-4">
              <div className="card-body">
                <small className="text-muted">Total Transaksi</small>
                <h3 className="fw-bold mb-0">{stats.all}</h3>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card border-0 shadow-sm rounded-4">
              <div className="card-body">
                <small className="text-muted">Pending</small>
                <h3 className="fw-bold mb-0 text-warning">{stats.pending}</h3>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card border-0 shadow-sm rounded-4">
              <div className="card-body">
                <small className="text-muted">Berhasil</small>
                <h3 className="fw-bold mb-0 text-success">{stats.paid}</h3>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card border-0 shadow-sm rounded-4">
              <div className="card-body">
                <small className="text-muted">Total Pendapatan</small>
                <h4 className="fw-bold mb-0 text-primary">
                  {formatPrice(stats.totalRevenue)}
                </h4>
              </div>
            </div>
          </div>
        </div>

        {/* FILTER */}
        <div className="d-flex gap-2 mb-4 flex-wrap">
          {[
            { key: "all",     label: "Semua",   count: stats.all,     cls: "btn-primary",   outlineCls: "btn-outline-primary"  },
            { key: "pending", label: "Pending", count: stats.pending, cls: "btn-warning",   outlineCls: "btn-outline-warning"  },
            { key: "paid",    label: "Berhasil",count: stats.paid,    cls: "btn-success",   outlineCls: "btn-outline-success"  },
            { key: "failed",  label: "Gagal",   count: stats.failed,  cls: "btn-danger",    outlineCls: "btn-outline-danger"   },
          ].map((f) => (
            <button
              key={f.key}
              className={`btn ${filter === f.key ? f.cls : f.outlineCls} rounded-pill px-4`}
              onClick={() => setFilter(f.key)}
            >
              {f.label} ({f.count})
            </button>
          ))}
        </div>

        {/* TABLE */}
        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : (
          <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
            <div className="table-responsive">
              <table className="table table-hover mb-0">
                <thead className="table-light">
                  <tr>
                    <th className="px-4 py-3">Order Number</th>
                    <th className="py-3">Customer</th>
                    <th className="py-3">Items</th>
                    <th className="py-3">Metode</th>
                    <th className="py-3">Total</th>
                    <th className="py-3">Status</th>
                    <th className="py-3">Tanggal</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredTransactions.length === 0 ? (
                    <tr>
                      <td colSpan="7" className="text-center py-5 text-muted">
                        Tidak ada data
                      </td>
                    </tr>
                  ) : (
                    filteredTransactions.map((trx) => {
                      const cartItems = parseCartItems(trx.cart_items);
                      const itemCount = cartItems.length > 0 ? `${cartItems.length} items` : "1 item";

                      return (
                        <tr key={trx.id}>
                          <td className="px-4 py-3">
                            <span className="badge bg-primary-subtle text-primary">
                              {trx.order_number}
                            </span>
                          </td>
                          <td className="py-3">
                            <div className="fw-semibold">{trx.customer?.name ?? "-"}</div>
                            <small className="text-muted">{trx.customer?.email ?? "-"}</small>
                          </td>
                          <td className="py-3">
                            <small className="text-muted">{itemCount}</small>
                          </td>
                          <td className="py-3">
                            <span className={`badge ${trx.payment_method === "manual" ? "bg-info" : "bg-secondary"}`}>
                              {trx.payment_method ?? "-"}
                            </span>
                          </td>
                          <td className="py-3">
                            <span className="fw-semibold">
                              {formatPrice(trx.total_amount)}
                            </span>
                          </td>
                          <td className="py-3">
                            <span className={`badge rounded-pill ${getStatusBadge(trx.payment_status)}`}>
                              {trx.payment_status}
                            </span>
                          </td>
                          <td className="py-3">
                            <small className="text-muted">
                              {formatDate(trx.created_at)}
                            </small>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}