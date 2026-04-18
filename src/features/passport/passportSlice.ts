import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { PassportState } from "./passportTypes";

const initialState: PassportState = {
  passportNumber: "",
  issueDate: "",
  expiryDate: "",
  countryOfIssue: "",
};

const passportSlice = createSlice({
  name: "passport",
  initialState,
  reducers: {
    updatePassportField: (
      state,
      action: PayloadAction<{ field: keyof PassportState; value: string }>,
    ) => {
      state[action.payload.field] = action.payload.value;
    },
    resetPassport: () => initialState,
  },
});

export const { updatePassportField, resetPassport } = passportSlice.actions;

export default passportSlice.reducer;
