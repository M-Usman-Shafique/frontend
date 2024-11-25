// src/redux/slices/userSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { api } from "@/utils/api";

const initialState = {
  user: null,
  token: null,
};

export const loadUser = createAsyncThunk(
  "user/loadUser",
  async (_, { dispatch }) => {
    try {
      const response = await api.get(`/api/auth/validate`);
      dispatch(setUser({ user: response.data.user }));
    } catch (error) {
      console.error("Token validation failed:", error.message);
      dispatch(clearUser());
    }
  }
);

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUser(state, action) {
      if (action.payload.user) {
        state.user = action.payload.user;
      }
      if (action.payload.token) {
        state.token = action.payload.token;
      }
    },
    setUsername(state, action) {
      if (state.user) {
        state.user.username = action.payload.username;
      }
    },
    setEmail(state, action) {
      if (state.user) {
        state.user.email = action.payload.email;
      }
    },
    setAvatar(state, action) {
      if (state.user) {
        // state.user.avatar = action.payload.avatar;
        state.user.avatar = {
          ...state.user.avatar,
          url: action.payload.avatar,
        };
      }
    },
    clearUser(state) {
      state.user = null;
      state.token = null;
      localStorage.removeItem("persist:user");
    },
  },
});

export const { setUser, clearUser, setUsername, setEmail, setAvatar } =
  userSlice.actions;
export default userSlice.reducer;
