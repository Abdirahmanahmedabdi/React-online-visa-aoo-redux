import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div style={{ padding: "40px" }}>
      <h1>Online Visa Application System</h1>
      <p>Welcome to the official visa application portal.</p>

      <Link to="/apply">
        <button style={{ marginTop: "20px" }}>
          Apply for Visa
        </button>
      </Link>
    </div>
  );
}