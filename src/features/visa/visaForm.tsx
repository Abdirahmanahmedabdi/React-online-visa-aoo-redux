import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { updateField, submitVisa } from "./visaSlice";

export default function VisaForm() {
  const dispatch = useAppDispatch();
  const { application, loading } = useAppSelector((state) => state.visa);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(
      updateField({
        field: e.target.name,
        value: e.target.value,
      }),
    );
  };

  const handleSubmit = () => {
    dispatch(submitVisa(application));
  };

  return (
    <div>
      <h2>Visa Application</h2>

      <input
        name="fullName"
        placeholder="Full Name"
        value={application.fullName}
        onChange={handleChange}
      />

      <input
        name="passportNumber"
        placeholder="Passport Number"
        value={application.passportNumber}
        onChange={handleChange}
      />

      <input
        name="nationality"
        placeholder="Nationality"
        value={application.nationality}
        onChange={handleChange}
      />

      <input
        type="date"
        name="travelDate"
        value={application.travelDate}
        onChange={handleChange}
      />

      <button onClick={handleSubmit} disabled={loading}>
        {loading ? "Submitting..." : "Submit"}
      </button>
    </div>
  );
}
