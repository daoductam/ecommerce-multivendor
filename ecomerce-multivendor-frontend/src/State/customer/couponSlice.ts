import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Cart } from "../../types/CartTypes";
import { api } from "../../config/Api";
// Giả sử bạn import api và kiểu Cart từ file khác
// import api from "@/config/api";
// import { Cart } from "@/types/cart";

const API_URL = "/api/coupons";

// 1. Interfaces
export interface Coupon {
  id: number;
  code: string;
  discountPercentage: number;
  validityStartDate: string;
  validityEndDate: string;
  minimumOrderValue: number;
  active: boolean;
}

export interface CouponState {
  coupons: Coupon[];
  cart: Cart | null;
  loading: boolean;
  error: string | null;
  couponCreated: boolean;
  couponApplied: boolean;
}

// 2. Initial State
const initialState: CouponState = {
  coupons: [],
  cart: null,
  loading: false,
  error: null,
  couponCreated: false,
  couponApplied: false,
};

// 3. Async Thunks
export const applyCoupon = createAsyncThunk<
  Cart,
  {
    apply: string;
    code: string;
    orderValue: number;
    jwt: string;
  },
  { rejectValue: string }
>(
  "coupon/applyCoupon",
  async ({ apply, code, orderValue, jwt }, { rejectWithValue }) => {
    try {
      const response = await api.post(`${API_URL}/apply`, null, {
        params: { apply, code, orderValue },
        headers: { Authorization: `Bearer ${jwt}` },
      });
      console.log("aplly coupon ", response.data);
      if(response.data.success){
          return response.data.data;
      }
      return rejectWithValue(response.data.message);
    } catch (error: any) {
      console.log("error", error);
      return rejectWithValue(
        error.response?.data.error || "Failed to apply coupon"
      );
    }
  }
);

// 4. Slice & Reducers
const couponSlice = createSlice({
  name: "coupon",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Xử lý khi bắt đầu gọi API
      .addCase(applyCoupon.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.couponApplied = false;
      })
      // Xử lý khi gọi API thành công
      .addCase(applyCoupon.fulfilled, (state, action) => {
        state.loading = false;
        state.cart = action.payload;

        if (action.meta.arg.apply == "true") {
          state.couponApplied = true;
        }
      })
      // Xử lý khi gọi API thất bại
      .addCase(
        applyCoupon.rejected,
        (state, action: PayloadAction<string | undefined>) => {
          state.loading = false;
          state.error = action.payload || "Failed to apply coupon";
          state.couponApplied = false;
        }
      );
    //   // Xử lý trường hợp updateCartItem (từ hình ảnh cuối cùng)
    //   .addCase(updateCartItem.rejected, (state, action) => {
    //      state.loading = false;
    //      state.error = action.payload as string;
    //   });
  },
});

export default couponSlice.reducer;
