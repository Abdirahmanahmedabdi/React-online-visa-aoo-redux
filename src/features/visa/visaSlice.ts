import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { VisaApplication } from "../../types/visa";
import { submitVisaApplication } from "./visaAPI";

interface VisaState {
  application: VisaApplication;
  loading: boolean;
  error: string | null;
}

const initialState: VisaState = {
  application: {
    fullName: "",
    passportNumber: "",
    nationality: "",
    travelDate: "",
    status: "idle",
  },
  loading: false,
  error: null,
};

export const submitVisa = createAsyncThunk(
  "visa/submit",
  async (data: VisaApplication) => {
    return await submitVisaApplication(data);
  },
);

const visaSlice = createSlice({
  name: "visa",
  initialState,
  reducers: {
    updateField: (state, action) => {
      const { field, value } = action.payload;
      state.application[field as keyof VisaApplication] = value;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(submitVisa.pending, (state) => {
        state.loading = true;
      })
      .addCase(submitVisa.fulfilled, (state) => {
        state.loading = false;
        state.application.status = "approved";
      })
      .addCase(submitVisa.rejected, (state) => {
        state.loading = false;
        state.application.status = "rejected";
      });
  },
});

export const { updateField } = visaSlice.actions;
export default visaSlice.reducer;
