import { useEffect, useState } from "react";
import api from "../api/api";

export default function AdminDashboard() {
  const [withdraws, setWithdraws] = useState([]);

  useEffect(() => {
    loadWithdraws();
  }, []);

  const loadWithdraws = async () => {
    const token = localStorage.getItem("adminToken");

    const res = await api.get("/admin/withdraws", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    setWithdraws(res.data);
  };

  const approve = async (id) => {
    const token = localStorage.getItem("adminToken");

    await api.post(
      `/admin/withdraw/approve/${id}`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    loadWithdraws();
  };

  const reject = async (id) => {
    const token = localStorage.getItem("adminToken");

    await api.post(
      `/admin/withdraw/reject/${id}`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    loadWithdraws();
  };

  return (
    <div style={{ padding: 40 }}>
      <h1>Admin Dashboard</h1>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>User</th>
            <th>Amount</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {withdraws.map((w) => (
            <tr key={w.id}>
              <td>{w.userId}</td>
              <td>{w.amount}</td>
              <td>{w.status}</td>

              <td>
                <button onClick={() => approve(w.id)}>
                  Approve
                </button>

                <button onClick={() => reject(w.id)}>
                  Reject
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}