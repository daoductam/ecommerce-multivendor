import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import axios from "axios";
import { RootState } from "../Store";
import { Order, OrderItem, OrderState } from "../../types/OrderTypes";
import { api } from "../../config/Api";
import { Address } from "../../types/UserTypes";
import { showSnackbar } from "../SnackbarSlice";
import { translateMessage } from "../../Util/TranslateMessage";

const initialState: OrderState = {
  orders: [],
  orderItem: null,
  currentOrder: null,
  paymentOrder: null,
  loading: false,
  error: null,
  orderCanceled: false,
};

const API_URL = "/api/orders";

// Fetch user order history
export const fetchUserOrderHistory = createAsyncThunk<Order[], string>(
  "orders/fetchUserOrderHistory",
  async (jwt, { rejectWithValue }) => {
    try {
      const response = await api.get(`${API_URL}/user`, {
        headers: { Authorization: `Bearer ${jwt}` },
      });
      console.log("order history fetched ", response.data);
      if(response.data.success){
         return response.data.data;
      }
      return rejectWithValue(response.data.message);
    } catch (error: any) {
      console.log("error ", error.response);
      return rejectWithValue(
        error.response.data.error || "Failed to fetch order history",
      );
    }
  },
);

// Fetch order by ID
export const fetchOrderById = createAsyncThunk<
  Order,
  { orderId: number; jwt: string }
>("orders/fetchOrderById", async ({ orderId, jwt }, { rejectWithValue }) => {
  try {
    const response = await api.get(`${API_URL}/${orderId}`, {
      headers: { Authorization: `Bearer ${jwt}` },
    });
    console.log("order fetched ", response.data);
    if(response.data.success){
        return response.data.data;
    }
    return rejectWithValue(response.data.message);
  } catch (error: any) {
    console.log("error ", error.response);
    return rejectWithValue("Failed to fetch order");
  }
});

// Create a new order
export const createOrder = createAsyncThunk<
  any,
  { address: Address; jwt: string; paymentGateway: string }
>(
  "orders/createOrder",
  async ({ address, jwt, paymentGateway }, { dispatch, rejectWithValue }) => {
    try {
      const response = await api.post(API_URL, address, {
        headers: { Authorization: `Bearer ${jwt}` },
        params: { paymentMethod: paymentGateway },
      });

      console.log("order created ", response.data);

      if(response.data.success){
          const data = response.data.data;
          dispatch(showSnackbar({ message: translateMessage("Order created successfully"), severity: "success" }));
          
          // Check if there's a payment link URL
          if (data.payment_link_url && data.payment_link_url.trim() !== "") {
            // Online payment - redirect to payment gateway
            window.location.href = data.payment_link_url;
          } else {
            // COD or no payment link - redirect to order success page
            // Extract order ID from payment_link_id (format: "COD_123")
            const orderId = data.payment_link_id?.replace("COD_", "") || "";
            window.location.href = `/payment-success/${orderId}`;
          }
          return data;
      }
      dispatch(showSnackbar({ message: translateMessage(response.data.message || "Failed to create order"), severity: "error" }));
      return rejectWithValue(response.data.message);
    } catch (error: any) {
      const errorMessage = translateMessage(error.response?.data?.message || "Failed to create order");
      dispatch(showSnackbar({ message: errorMessage, severity: "error" }));
      return rejectWithValue(errorMessage);
    }
  },
);

export const fetchOrderItemById = createAsyncThunk<
  OrderItem,
  { orderItemId: number; jwt: string }
>(
  "orders/fetchOrderItemById",
  async ({ orderItemId, jwt }, { rejectWithValue }) => {
    try {
      const response = await api.get(`${API_URL}/item/${orderItemId}`, {
        headers: { Authorization: `Bearer ${jwt}` },
      });
      console.log("order item fetched ", response.data);
      if(response.data.success){
          return response.data.data;
      }
      return rejectWithValue(response.data.message);
    } catch (error: any) {
      console.log("error ", error.response);
      return rejectWithValue("Failed to create order");
    }
  },
);

// payment success handler
export const paymentSuccess = createAsyncThunk<
  any,
  { paymentId: string; jwt: string; paymentLinkId: string }
>(
  "orders/paymentSuccess",
  async ({ paymentId, jwt, paymentLinkId }, { rejectWithValue }) => {
    try {
      const response = await api.get(`/api/payment/${paymentId}`, {
        headers: {
          Authorization: `Bearer ${jwt}`,
        },
        params: { paymentLinkId },
      });

      console.log("payment success ", response.data);
      if(response.data.success){
          return response.data.data;
      }
      return rejectWithValue(response.data.message);
    } catch (error: any) {
      console.log("error ", error.response);
      if (error.response) {
        return rejectWithValue(
          error.response.data.message || "Payment verification failed",
        );
      }
      return rejectWithValue("Failed to fetch order"); // Lưu ý: Có thể đổi thành "Payment verification failed"
    }
  },
);

export const cancelOrder = createAsyncThunk<Order, any>(
  "orders/cancelOrder",
  async (orderId, { dispatch, rejectWithValue }) => {
    try {
      const response = await api.put(
        `${API_URL}/${orderId}/cancel`,
        {},
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("jwt")}`,
          },
        },
      );
      console.log("cancel order ", response.data);
      if(response.data.success){
          dispatch(showSnackbar({ message: translateMessage("Order canceled successfully"), severity: "success" }));
          return response.data.data;
      }
      dispatch(showSnackbar({ message: translateMessage(response.data.message || "Failed to cancel order"), severity: "error" }));
      return rejectWithValue(response.data.message);
    } catch (error: any) {
      const errorMessage = translateMessage(error.response?.data?.message || "Failed to cancel order");
      dispatch(showSnackbar({ message: errorMessage, severity: "error" }));
      return rejectWithValue(errorMessage);
    }
  },
);

const orderSlice = createSlice({
  name: "orders",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch user order history
      .addCase(fetchUserOrderHistory.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.orderCanceled = false;
      })
      .addCase(
        fetchUserOrderHistory.fulfilled,
        (state, action: PayloadAction<Order[]>) => {
          state.orders = action.payload;
          state.loading = false;
        },
      )
      .addCase(fetchUserOrderHistory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Fetch order by ID
      .addCase(fetchOrderById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        fetchOrderById.fulfilled,
        (state, action: PayloadAction<Order>) => {
          state.currentOrder = action.payload;
          state.loading = false;
        },
      )
      .addCase(fetchOrderById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Create a new order
      .addCase(createOrder.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createOrder.fulfilled, (state, action: PayloadAction<any>) => {
        state.paymentOrder = action.payload;
        state.loading = false;
      })
      .addCase(createOrder.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Fetch Order Item by ID
      .addCase(fetchOrderItemById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchOrderItemById.fulfilled, (state, action) => {
        state.loading = false;
        state.orderItem = action.payload;
      })
      .addCase(fetchOrderItemById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // payment success handler
      .addCase(paymentSuccess.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(paymentSuccess.fulfilled, (state, action) => {
        state.loading = false;
        console.log("Payment successful:", action.payload);
      })
      .addCase(paymentSuccess.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(cancelOrder.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.orderCanceled = false;
      })
      .addCase(cancelOrder.fulfilled, (state, action) => {
        state.loading = false;
        state.orders = state.orders.map((order) =>
          order.id === action.payload.id ? action.payload : order,
        );
        state.orderCanceled = true;
        state.currentOrder = action.payload;
      })
      .addCase(cancelOrder.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export default orderSlice.reducer;
