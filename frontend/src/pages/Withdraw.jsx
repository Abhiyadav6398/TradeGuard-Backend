import { useState } from "react";
import api from "../api/api";
import toast from "react-hot-toast";

export default function Withdraw() {
  const [form, setForm] = useState({
    amount: "",
    paymentMethod: "UPI",
    accountNumber: "",
  });

  const withdraw = async () => {
    try {
      await api.post("/withdraw/request", form);
      toast.success("Withdraw Request Submitted");
    } catch (err) {
      toast.error(err.response?.data?.message || "Withdraw Failed");
    }
  };

  return (
    <div style={{ padding: 40 }}>
      <h1>Withdraw</h1>

      <input
        placeholder="Amount"
        onChange={(e) =>
          setForm({ ...form, amount: e.target.value })
        }
      />

      <br /><br />

      <input
        placeholder="UPI ID"
        onChange={(e) =>
          setForm({ ...form, accountNumber: e.target.value })
        }
      />

      <br /><br />

      <button onClick={withdraw}>Submit Withdraw</button>
    </div>
  );
}