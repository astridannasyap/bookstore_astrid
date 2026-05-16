import { useEffect, useState } from "react";
import { getUsers } from "../../../_services/user";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getUsers();
        setUsers(data);
      } catch (error) {
        console.error(
          "Gagal mengambil data user:",
          error
        );
      }
    };

    fetchData();
  }, []);

  return (
    <section className="container-fluid py-4">

      {/* Card */}
      <div className="card border-0 shadow-sm rounded-4 overflow-hidden">

        {/* Header */}
        <div className="card-body border-bottom d-flex justify-content-between align-items-center flex-wrap gap-3">

          <div>
            <h4 className="fw-bold mb-1">
              Users
            </h4>

            <p className="text-muted mb-0">
              Manage user accounts
            </p>
          </div>
        </div>

        {/* Table */}
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">

            {/* Head */}
            <thead
              className="text-white"
              style={{
                background:
                  "linear-gradient(90deg, #2563eb, #1d4ed8)",
              }}
            >
              <tr>
                <th className="py-3 px-3">
                  No
                </th>
                <th className="py-3">
                  User
                </th>
                <th className="py-3">
                  Email
                </th>
                <th className="py-3">
                  Role
                </th>
                <th className="py-3">
                  Created At
                </th>
              </tr>
            </thead>

            {/* Body */}
            <tbody>
              {users.length > 0 ? (
                users.map(
                  (user, index) => (
                    <tr key={user.id}>

                      {/* No */}
                      <td className="px-3 fw-semibold">
                        {index + 1}
                      </td>

                      {/* User */}
                      <td>
                        <div className="d-flex align-items-center gap-3">

                          <div
                            className="rounded-circle d-flex align-items-center justify-content-center text-white fw-bold"
                            style={{
                              width:
                                "45px",
                              height:
                                "45px",
                              background:
                                user.role ===
                                "admin"
                                  ? "linear-gradient(135deg,#f59e0b,#d97706)"
                                  : "linear-gradient(135deg,#2563eb,#1d4ed8)",
                            }}
                          >
                            {user.name
                              ?.charAt(
                                0
                              )
                              .toUpperCase()}
                          </div>

                          <div>
                            <h6 className="mb-0 fw-bold text-dark">
                              {
                                user.name
                              }
                            </h6>

                            <small className="text-muted">
                              ID: #
                              {
                                user.id
                              }
                            </small>
                          </div>
                        </div>
                      </td>

                      {/* Email */}
                      <td>
                        <span className="text-muted">
                          {
                            user.email
                          }
                        </span>
                      </td>

                      {/* Role */}
                      <td>
                        <span
                          className={`badge px-3 py-2 rounded-pill ${
                            user.role ===
                            "admin"
                              ? "bg-warning text-dark"
                              : "bg-primary"
                          }`}
                        >
                          <i
                            className={`bi me-1 ${
                              user.role ===
                              "admin"
                                ? "bi-shield-lock-fill"
                                : "bi-person-fill"
                            }`}
                          ></i>

                          {
                            user.role
                          }
                        </span>
                      </td>

                      {/* Created */}
                      <td>
                        <span className="text-muted">
                          {new Date(
                            user.created_at
                          ).toLocaleDateString(
                            "id-ID"
                          )}
                        </span>
                      </td>


                    </tr>
                  )
                )
              ) : (
                <tr>
                  <td
                    colSpan="6"
                    className="text-center py-5 text-muted"
                  >
                    <i className="bi bi-people fs-1 d-block mb-3"></i>

                    Data user tidak ditemukan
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