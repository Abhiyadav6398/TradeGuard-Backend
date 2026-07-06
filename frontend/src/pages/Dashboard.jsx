import { Link } from "react-router-dom";

export default function Dashboard() {
  return (
    <div style={{ padding: 50 }}>
      <h1>User Dashboard</h1>

      <br />

      <Link to="/wallet">Wallet</Link>

      <br /><br />

      <Link to="/deposit">Deposit</Link>

      <br /><br />

      <Link to="/withdraw">Withdraw</Link>

      <br /><br />

      <Link to="/history">History</Link>
    </div>
  );
}