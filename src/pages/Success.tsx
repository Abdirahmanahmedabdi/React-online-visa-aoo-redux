import { Link } from "react-router-dom";

export default function Success() {
  return (
    <div style={{ padding: "40px" }}>
      <h2>🎉 Application Submitted Successfully!</h2>
      <p>Your visa application has been received.</p>

      <Link to="/">
        <button>Go Back Home</button>
      </Link>
    </div>
  );
}
