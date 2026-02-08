import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { api } from "../config/Api";
import { User } from "../types/UserTypes";
import { showSnackbar } from "./SnackbarSlice";
import { translateMessage } from "../Util/TranslateMessage";

export const sendLoginSignupOtp = createAsyncThunk(
  "/auth/sendLoginSignupOtp",
  async ({ email, isLogin, role }: { email: string, isLogin?: boolean, role?: string }, { dispatch, rejectWithValue }) => {
    try {
      const finalEmail = isLogin ? `signing_${email}` : email;
      const response = await api.post("/auth/sent/login-signup-otp", { 
          email: finalEmail,
          role: role 
      });
      console.log("login otp ", response);
      dispatch(showSnackbar({ message: translateMessage(response.data.message || "OTP sent successfully"), severity: "success" }));
      return response.data;
    } catch (error: any) {
      console.error("error -----", error);
      const errorMessage = translateMessage(error.response?.data?.message || "Failed to send OTP");
      dispatch(showSnackbar({ message: errorMessage, severity: "error" }));
      return rejectWithValue(errorMessage);
    }
  }
);

export const signin = createAsyncThunk<any, any>(
  "/auth/signin",
  async (loginRequest, { dispatch, rejectWithValue }) => {
    try {
      const response = await api.post("/auth/signing", loginRequest);
      console.log("login success ", response.data);
      if(response.data.success){
        localStorage.setItem("jwt", response.data.data.jwt);
        dispatch(showSnackbar({ message: translateMessage("Login success"), severity: "success" }));
        return response.data.data.jwt;
      }
      dispatch(showSnackbar({ message: translateMessage(response.data.message || "Login failed"), severity: "error" }));
      return rejectWithValue(response.data.message);
    } catch (error: any) {
      console.error("error -----", error);
      const errorMessage = translateMessage(error.response?.data?.message || "Login failed");
      dispatch(showSnackbar({ message: errorMessage, severity: "error" }));
      return rejectWithValue(errorMessage);
    }
  }
);

export const signup = createAsyncThunk<any, any>(
  "/auth/signup",
  async (signupRequest, { dispatch, rejectWithValue }) => {
    try {
      const response = await api.post("/auth/signup", signupRequest);
      console.log("signup success ", response.data);
      if(response.data.success){
          localStorage.setItem("jwt", response.data.data.jwt);
          dispatch(showSnackbar({ message: translateMessage("Register success"), severity: "success" }));
          return response.data.data.jwt;
      }
      dispatch(showSnackbar({ message: translateMessage(response.data.message || "Signup failed"), severity: "error" }));
      return rejectWithValue(response.data.message);
    } catch (error: any) {
      console.error("error -----", error);
      const errorMessage = translateMessage(error.response?.data?.message || "Signup failed");
      dispatch(showSnackbar({ message: errorMessage, severity: "error" }));
      return rejectWithValue(errorMessage);
    }
  }
);

export const fetchUserProfile = createAsyncThunk<any, any>(
  "/auth/fetchUserProfile",
  async ({ jwt }, { rejectWithValue }) => {
    try {
      const response = await api.get("/api/users/profile", {
        headers: {
          Authorization: `Bearer ${jwt}`,
        },
      });
      console.log("user profile ", response.data);
      if(response.data.success){
          return response.data.data;
      }
      return rejectWithValue(response.data.message)
    } catch (error) {
      console.error("error -----", error);
      return rejectWithValue("Failed to fetch user profile");
    }
  }
);

export const logout = createAsyncThunk<any, any>(
  "/auth/logout",
  async (navigate, { rejectWithValue }) => {
    try {
      localStorage.clear();
      console.log("logout success");
      navigate("/");
    } catch (error) {
      console.error("error -----", error);
    }
  }
);

interface AuthState {
  jwt: string | null;
  optSent: boolean;
  isLoggedIn: boolean;
  user: User | null;
  loading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  jwt: localStorage.getItem("jwt") || null,
  optSent: false,
  isLoggedIn: !!localStorage.getItem("jwt"),
  user: null,
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    resetAuthState: (state) => {
        state.optSent = false;
        state.error = null;
        state.loading = false;
    }
  },
  extraReducers: (builder) => {
    builder.addCase(sendLoginSignupOtp.pending, (state) => {
      state.loading = true;
      state.error = null;
    });

    builder.addCase(sendLoginSignupOtp.fulfilled, (state, action) => {
      state.loading = false;
      state.optSent = true;
    });

    builder.addCase(sendLoginSignupOtp.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });

    builder.addCase(signin.pending, (state) => {
        state.loading = true;
        state.error = null;
    });
    builder.addCase(signin.fulfilled, (state, action) => {
      state.loading = false;
      state.jwt = action.payload;
      state.isLoggedIn = true;
    });
    builder.addCase(signin.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
    });

    builder.addCase(signup.pending, (state) => {
        state.loading = true;
        state.error = null;
    });
    builder.addCase(signup.fulfilled, (state, action) => {
      state.loading = false;
      state.jwt = action.payload;
      state.isLoggedIn = true;
    });
    builder.addCase(signup.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
    });

    builder.addCase(fetchUserProfile.fulfilled, (state, action) => {
      state.user = action.payload;
      state.isLoggedIn = true;
    });

    builder.addCase(fetchUserProfile.rejected, (state) => {
      state.loading = false;
      state.error = null;
      state.isLoggedIn = false;
      state.user = null;
      localStorage.removeItem("jwt");
    });

    builder.addCase(logout.fulfilled, (state) => {
      state.jwt = null;
      state.isLoggedIn = false;
      state.user = null;
      state.optSent = false;
    });
  },
});

export const { resetAuthState } = authSlice.actions;
export default authSlice.reducer;
