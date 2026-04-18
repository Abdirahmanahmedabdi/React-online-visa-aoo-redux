import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { submitVisa } from "../features/visa/visaSlice";

export default function Review() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const { application, loading } = useAppSelector((state) => state.visa);

  const passport = useAppSelector((state) => state.passport);

  const handleConfirm = async () => {
    await dispatch(submitVisa(application));
    navigate("/success");
  };

  return (
    <div style={{ padding: "30px" }}>
      <h2>Review Your Application</h2>

      {/* VISA INFO */}
      <h3>Visa Information</h3>
      <p>
        <strong>Full Name:</strong> {application.fullName}
      </p>
      <p>
        <strong>Nationality:</strong> {application.nationality}
      </p>
      <p>
        <strong>Travel Date:</strong> {application.travelDate}
      </p>

      {/* PASSPORT INFO */}
      <h3 style={{ marginTop: "20px" }}>Passport Information</h3>

      <p>
        <strong>Passport Number:</strong> {passport.passportNumber}
      </p>

      <p>
        <strong>Issue Date:</strong> {passport.issueDate}
      </p>

      <p>
        <strong>Expiry Date:</strong> {passport.expiryDate}
      </p>

      <p>
        <strong>Country of Issue:</strong> {passport.countryOfIssue}
      </p>

      <div style={{ marginTop: "20px" }}>
        <button onClick={() => navigate("/apply")}>Edit</button>

        <button
          onClick={handleConfirm}
          disabled={loading}
          style={{ marginLeft: "10px" }}
        >
          {loading ? "Submitting..." : "Confirm & Submit"}
        </button>
      </div>
    </div>
  );
}
