// src/redux/slices/userSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { domain } from "@/app/page";

const initialState = {
  user: null,
  token: null,
};

export const loadUser = createAsyncThunk(
  "user/loadUser",
  async (_, { dispatch }) => {
    try {
      const response = await axios.get(`${domain}/api/auth/validate`, {
        withCredentials: true,
      });
      dispatch(setUser({ user: response.data.user }));
    } catch (error) {
      dispatch(clearUser());
    }
  }
);

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUser(state, action) {
      state.user = action.payload.user;
      state.token = action.payload.token;
    },
    clearUser(state) {
      state.user = null;
      state.token = null;
      localStorage.removeItem("persist:user");
    },
  },
});

export const { setUser, clearUser } = userSlice.actions;
export default userSlice.reducer;
