import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Cart, CartItem } from "../../types/CartTypes";
import { api } from "../../config/Api";
import {
  sumCartItemMrpPrice,
  sumCartItemSellingPrice,
} from "../../Util/sumCartItemMrpPrice";
import { RootState } from "../Store";
import { applyCoupon } from "./couponSlice";
import { showSnackbar } from "../SnackbarSlice";
import { translateMessage } from "../../Util/TranslateMessage";
import { logout } from "../AuthSlice";

interface CartState {
  cart: Cart | null;
  loading: boolean;
  error: string | null;
}

const initialState: CartState = {
  cart: null,
  loading: false,
  error: null,
};

// Define the base URL for the API
const API_URL = "/api/cart";

export const fetchUserCart = createAsyncThunk<Cart, string>(
  "cart/fetchUserCart",
  async (jwt: string, { rejectWithValue }) => {
    try {
      const response = await api.get(API_URL, {
        headers: {
          Authorization: `Bearer ${jwt}`,
        },
      });
      console.log("Cart fetched ", response.data);
      if(response.data.success){
          return response.data.data;
      }
      return rejectWithValue(response.data.message);
    } catch (error: any) {
      console.log("error ", error.response);
      return rejectWithValue("Failed to fetch user cart");
    }
  },
);
interface AddItemRequest {
  productId: number | undefined;
  size: string;
  quantity: number;
}

export const addItemToCart = createAsyncThunk<
  Cart,
  { jwt: string | null; request: AddItemRequest }
>("cart/addItemToCart", async ({ jwt, request }, { dispatch, rejectWithValue }) => {
  try {
    const response = await api.put(`${API_URL}/add`, request, {
      headers: {
        Authorization: `Bearer ${jwt}`,
      },
    });

    console.log("Cart added ", response.data);
    if(response.data.success){
       dispatch(showSnackbar({ message: translateMessage(response.data.message || "Item added to cart successfully"), severity: "success" }));
       return response.data.data;
    }
    dispatch(showSnackbar({ message: translateMessage(response.data.message || "Failed to add item to cart"), severity: "error" }));
    return rejectWithValue(response.data.message);
  } catch (error: any) {
    const errorMessage = translateMessage(error.response?.data?.message || "Failed to add item to cart");
    dispatch(showSnackbar({ message: errorMessage, severity: "error" }));
    return rejectWithValue(errorMessage);
  }
});

export const deleteCartItem = createAsyncThunk<
  Cart,
  { jwt: string; cartItemId: number }
>("cart/deleteCartItem", async ({ jwt, cartItemId }, { dispatch, rejectWithValue }) => {
  try {
    const response = await api.delete(`${API_URL}/item/${cartItemId}`, {
      headers: { Authorization: `Bearer ${jwt}` },
    });
    if(response.data.success){
        dispatch(showSnackbar({ message: translateMessage("Item removed from Cart"), severity: "success" }));
        return response.data.data;
    }
    dispatch(showSnackbar({ message: translateMessage(response.data.message || "Failed to delete cart item"), severity: "error" }));
    return rejectWithValue(response.data.message);
  } catch (error: any) {
    const errorMessage = translateMessage(error.response?.data?.message || "Failed to delete cart item");
    dispatch(showSnackbar({ message: errorMessage, severity: "error" }));
    return rejectWithValue(errorMessage);
  }
});

export const updateCartItem = createAsyncThunk<
  Cart,
  { jwt: string | null; cartItemId: number; cartItem: any }
>(
  "cart/updateCartItem",
  async ({ jwt, cartItemId, cartItem }, { rejectWithValue }) => {
    try {
      const response = await api.put(
        `${API_URL}/item/${cartItemId}`,
        cartItem,
        {
          headers: { Authorization: `Bearer ${jwt}` },
        },
      );
      console.log("Cart item updated ", response.data);
      if(response.data.success){
          return response.data.data;
      }
      return rejectWithValue(response.data.message);
    } catch (error: any) {
      return rejectWithValue(
        error.response.data.message || "Lỗi cập nhật sản phẩm vào giỏ",
      );
    }
  },
);

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    resetCartState: (state) => {
      state.cart = null;
      state.loading = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserCart.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        fetchUserCart.fulfilled,
        (state, action: PayloadAction<Cart>) => {
          state.cart = action.payload;
          state.loading = false;
        },
      )
      .addCase(fetchUserCart.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(addItemToCart.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        addItemToCart.fulfilled,
        (state, action: PayloadAction<Cart>) => {
          state.cart = action.payload;
          state.loading = false;
        },
      )
      .addCase(addItemToCart.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(deleteCartItem.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteCartItem.fulfilled, (state, action: PayloadAction<Cart>) => {
        state.cart = action.payload;
        state.loading = false;
      })
      .addCase(deleteCartItem.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(updateCartItem.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateCartItem.fulfilled, (state, action: PayloadAction<Cart>) => {
        state.cart = action.payload;
        state.loading = false;
      })
      .addCase(updateCartItem.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(applyCoupon.fulfilled, (state, action) => {
        state.loading = false;
        state.cart = action.payload;
      })
      .addCase(logout.fulfilled, (state) => {
        state.cart = null;
        state.loading = false;
        state.error = null;
      });
  },
});

export default cartSlice.reducer;
export const { resetCartState } = cartSlice.actions;

// export const selectCart = (state: RootState) => state.cart.cart;
// export const selectCartLoading = (state: RootState) => state.cart.loading;
// export const selectCartError = (state: RootState) => state.cart.error;
