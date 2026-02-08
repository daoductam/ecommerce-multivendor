import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { api } from "../../config/Api";
import { logout } from "../AuthSlice";

export const fetchSellerProfile = createAsyncThunk(
  "/seller/fetchSellerProfile",
  async (jwt: string, { rejectWithValue }) => {
    try {
      const response = await api.get("/sellers/profile", {
        headers: {
          Authorization: `Bearer ${jwt}`,
        },
      });
      console.log("fetch seller profile", response.data);
      return response.data.data;
    } catch (error: any) {
        return rejectWithValue(error.response?.data?.message || "Failed to fetch profile");
    }
  }
);

export const fetchSellerReport = createAsyncThunk(
    "/seller/fetchSellerReport",
    async (jwt: string, { rejectWithValue }) => {
      try {
        const response = await api.get("/sellers/report", {
          headers: {
            Authorization: `Bearer ${jwt}`,
          },
        });
        console.log("fetch seller report", response.data);
        return response.data.data;
      } catch (error: any) {
        return rejectWithValue(error.response?.data?.message || "Failed to fetch report");
      }
    }
  );

export const fetchAllSellers = createAsyncThunk<any[], string>(
    "/seller/fetchAllSellers",
    async (status: string, { rejectWithValue }) => {
      try {
        const response = await api.get("/sellers", {
            params: { status },
            headers: {
                Authorization: `Bearer ${localStorage.getItem("jwt")}`,
            },
        });
        console.log("fetch all sellers", response.data);
        return response.data.data;
      } catch (error: any) {
        return rejectWithValue(error.response?.data?.message || "Failed to fetch sellers");
      }
    }
  );

export const updateSellerAccountStatus = createAsyncThunk<
    any,
    { id: number; status: string }
>(
    "/seller/updateSellerAccountStatus",
    async ({ id, status }, { rejectWithValue }) => {
        try {
            const response = await api.patch(`/api/seller/${id}/status/${status}`, null, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("jwt")}`,
                },
            });
            console.log("update seller status", response.data);
            return response.data.data;
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || "Failed to update seller status");
        }
    }
);

interface SellerState {
  sellers: any[];
  selectedSeller: any;
  profile: any;
  report: any;
  loading: boolean;
  error: any;
}

const initialState: SellerState = {
  sellers: [],
  selectedSeller: null,
  profile: null,
  report: null,
  loading: false,
  error: null,
};


const sellerSlice = createSlice({
  name: "sellers",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchSellerProfile.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchSellerProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.profile = action.payload;
      })
      .addCase(fetchSellerProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchSellerReport.fulfilled, (state, action) => {
        state.report = action.payload;
      })
      .addCase(fetchAllSellers.fulfilled, (state, action) => {
          state.sellers = action.payload;
      })
      .addCase(updateSellerAccountStatus.fulfilled, (state, action) => {
          const index = state.sellers.findIndex((s) => s.id === action.payload.id);
          if(index !== -1){
              state.sellers[index] = action.payload;
          }
      })
      .addCase(logout.fulfilled, (state) => {
          state.profile = null;
          state.report = null;
          state.sellers = [];
          state.selectedSeller = null;
      });
  },
});

export default sellerSlice.reducer;
