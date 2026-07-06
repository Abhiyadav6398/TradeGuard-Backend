import { useState } from "react";
import api from "../api/api";
import toast from "react-hot-toast";

export default function Deposit() {

  const [amount, setAmount] = useState("");

  const submit = async () => {

    try {

      await api.post("/deposit/request", {
        amount,
        paymentMethod: "UPI",
        transactionId: "TXN123456",
      });

      toast.success("Deposit Request Submitted");

    } catch (err) {

      toast.error(err.response?.data?.message || "Failed");

    }

  };

  return (
    <div style={{ padding: 50 }}>

      <h1>Deposit</h1>

      <input
        placeholder="Amount"
        onChange={(e) => setAmount(e.target.value)}
      />

      <br /><br />

      <button onClick={submit}>
        Submit
      </button>

    </div>
  );

}