import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type UserState = { // Renamed from 'User' to 'UserState' for clarity
  details: string;
};

const initialState: UserState = {
  details: "",
};

export const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    // Define the type of the payload as string (since you are setting state.id)
    setUserDetails: (state, action: PayloadAction<string>) => {
      // action.payload is now guaranteed to be a string
      state.details = action.payload;
    },
  },
});

export const { setUserDetails } = userSlice.actions;
export default userSlice.reducer;