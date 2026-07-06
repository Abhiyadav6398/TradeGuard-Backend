import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div
      style={{
        width: 200,
        background: "#eee",
        height: "100vh",
        padding: 20,
      }}
    >
      <p><Link to="/dashboard">Dashboard</Link></p>
      <p><Link to="/wallet">Wallet</Link></p>
      <p><Link to="/deposit">Deposit</Link></p>
      <p><Link to="/withdraw">Withdraw</Link></p>
      <p><Link to="/history">History</Link></p>
    </div>
  );
}