import axios from "axios";
import type { VisaApplication } from "../../types/visa";

export const submitVisaApplication = async (data: VisaApplication) => {
  const response = await axios.post("https://example.com/api/visa", data);
  return response.data;
};
