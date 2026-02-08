import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { api } from "../../config/Api";
import { logout } from "../AuthSlice";

export const createSeller = createAsyncThunk<any, any>(
    "/sellers/createSeller",
    async (sellerData, { rejectWithValue }) => {
        try {
            const response = await api.post("/sellers", sellerData);
            console.log("create seller success ", response.data);
            return response.data;
        } catch (error: any) {
            console.error("error -----", error);
            return rejectWithValue(error.response?.data?.message || "Failed to create seller");
        }
    }
);

export const verifySellerEmail = createAsyncThunk<any, string>(
    "/sellers/verifySellerEmail",
    async (otp, { rejectWithValue }) => {
        try {
            const response = await api.patch(`/sellers/verify/${otp}`);
            console.log("verify seller success ", response.data);
            return response.data;
        } catch (error: any) {
            console.error("error -----", error);
            return rejectWithValue(error.response?.data?.message || "Verification failed");
        }
    }
);

export const sellerLogin = createAsyncThunk<any, any>(
  "/sellers/login",
  async ({ loginRequest, navigate }, { rejectWithValue }) => {
    try {
      const response = await api.post("/sellers/login", loginRequest);
      console.log("login success ", response.data);
      const jwt = response.data.data.jwt;
      localStorage.setItem("jwt", jwt);
      navigate("/seller");
      return jwt;
    } catch (error: any) {
      console.error("error -----", error);
      return rejectWithValue(error.response?.data?.message || "Login failed");
    }
  }
);

interface SellerAuthState {
    loading: boolean;
    error: string | null;
    sellerCreated: boolean;
    isVerified: boolean;
    jwt: string | null;
}

const initialState: SellerAuthState = {
    loading: false,
    error: null,
    sellerCreated: false,
    isVerified: false,
    jwt: localStorage.getItem("jwt") || null,
};


const sellerAuthSlice = createSlice({
    name: "sellerAuth",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(createSeller.pending, (state) => {
                state.loading = true;
                state.error = null;
                state.sellerCreated = false;
            })
            .addCase(createSeller.fulfilled, (state) => {
                state.loading = false;
                state.sellerCreated = true;
            })
            .addCase(createSeller.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })
            .addCase(verifySellerEmail.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(verifySellerEmail.fulfilled, (state) => {
                state.loading = false;
                state.isVerified = true;
            })
            .addCase(verifySellerEmail.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })
            .addCase(sellerLogin.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(sellerLogin.fulfilled, (state, action) => {
                state.loading = false;
                state.jwt = action.payload;
            })
            .addCase(sellerLogin.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })
            .addCase(logout.fulfilled, (state) => {
                state.jwt = null;
                state.sellerCreated = false;
                state.isVerified = false;
            });
    },
});

export default sellerAuthSlice.reducer;
