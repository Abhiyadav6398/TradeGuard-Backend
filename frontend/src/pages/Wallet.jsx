import { useEffect, useState } from "react";
import api from "../api/api";

export default function Wallet() {

  const [balance, setBalance] = useState(0);

  useEffect(() => {

    api.get("/wallet/balance").then((res) => {
      setBalance(res.data.balance);
    });

  }, []);

  return (
    <div style={{ padding: 50 }}>
      <h1>Wallet</h1>

      <h2>Balance : ₹ {balance}</h2>
    </div>
  );

}