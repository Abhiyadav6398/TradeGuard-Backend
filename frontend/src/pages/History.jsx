import { useEffect, useState } from "react";
import api from "../api/api";

export default function History() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    api.get("/transaction/history").then((res) => {
      setHistory(res.data);
    });
  }, []);

  return (
    <div style={{ padding: 40 }}>
      <h1>Transaction History</h1>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Type</th>
            <th>Amount</th>
            <th>Status</th>
            <th>Remark</th>
          </tr>
        </thead>

        <tbody>
          {history.map((item) => (
            <tr key={item.id}>
              <td>{item.type}</td>
              <td>{item.amount}</td>
              <td>{item.status}</td>
              <td>{item.remark}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}