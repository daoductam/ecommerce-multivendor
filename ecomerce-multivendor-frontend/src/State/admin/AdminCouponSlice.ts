import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { Coupon } from "../../types/CouponTypes";
import { api } from "../../config/Api";

const API_URL = "/api/coupons";

export const createCoupon = createAsyncThunk<
  Coupon,
  { coupon: any; jwt: string },
  { rejectValue: string }
>("coupon/createCoupon", async ({ coupon, jwt }, { rejectWithValue }) => {
  try {
    const response = await api.post(`${API_URL}/admin/create`, coupon, {
      headers: { Authorization: `Bearer ${jwt}` },
    });
    console.log("created coupon ", response.data);
    if(response.data.success){
        return response.data.data;
    }
    return rejectWithValue(response.data.message);
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || "Failed to create coupon");
  }
});

export const fetchCoupons = createAsyncThunk<
    Coupon[],
    string,
    { rejectValue: string }
>("coupon/fetchCoupons", async (jwt, { rejectWithValue }) => {
    try {
        const response = await api.get(`${API_URL}/admin/all`, {
            headers: { Authorization: `Bearer ${jwt}` },
        });
        console.log("fetched coupons ", response.data);
        if(response.data.success){
            return response.data.data;
        }
        return rejectWithValue(response.data.message);
    } catch (error: any) {
        return rejectWithValue(error.response?.data?.message || "Failed to fetch coupons");
    }
});

export const deleteCoupon = createAsyncThunk<
    number,
    { id: number; jwt: string },
    { rejectValue: string }
>("coupon/deleteCoupon", async ({ id, jwt }, { rejectWithValue }) => {
    try {
        const response = await api.delete(`${API_URL}/admin/delete/${id}`, {
            headers: { Authorization: `Bearer ${jwt}` },
        });
        console.log("deleted coupon ", response.data);
        if(response.data.success){
            return id;
        }
        return rejectWithValue(response.data.message);
    } catch (error: any) {
        return rejectWithValue(error.response?.data?.message || "Failed to delete coupon");
    }
});

interface CouponState {
    coupons: Coupon[];
    loading: boolean;
    error: string | null;
    couponCreated: boolean;
}

const initialState: CouponState = {
    coupons: [],
    loading: false,
    error: null,
    couponCreated: false,
};

const couponSlice = createSlice({
    name: "coupons",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchCoupons.pending, (state) => {
                state.loading = true;
                state.error = null;
                state.couponCreated = false;
            })
            .addCase(fetchCoupons.fulfilled, (state, action) => {
                state.loading = false;
                state.coupons = action.payload;
            })
            .addCase(fetchCoupons.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })
            .addCase(createCoupon.pending, (state) => {
                state.loading = true;
                state.error = null;
                state.couponCreated = false;
            })
            .addCase(createCoupon.fulfilled, (state, action) => {
                state.loading = false;
                state.couponCreated = true;
                state.coupons.push(action.payload);
            })
            .addCase(createCoupon.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })
            .addCase(deleteCoupon.fulfilled, (state, action) => {
                state.coupons = state.coupons.filter((coupon) => coupon.id !== action.payload);
            });
    },
});

export default couponSlice.reducer;
