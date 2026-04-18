export interface VisaApplication {
  fullName: string;
  passportNumber: string;
  nationality: string;
  travelDate: string;
  status: "idle" | "loading" | "approved" | "rejected";
}
