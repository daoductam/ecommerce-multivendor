import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { api } from "../../config/Api";
import { Product } from "../../types/ProductTypes";
import { showSnackbar } from "../SnackbarSlice";
import { translateMessage } from "../../Util/TranslateMessage";
import { logout } from "../AuthSlice";

export const fetchSellerProducts = createAsyncThunk<Product[], any>(
  "/sellerProduct/fetchSellerProducts",
  async (jwt, { rejectWithValue }) => {
    try {
      const response = await api.get(`/sellers/products`, {
        headers: {
          Authorization: `Bearer ${jwt}`,
        },
      });
      console.log("fetch seller product", response.data);
      if(response.data.success){
          return response.data.data;
      }
      return rejectWithValue(response.data.message);
    } catch (error) {
      console.error("error -----", error);
    }
  }
);

export const createProduct = createAsyncThunk<
  Product,
  { request: any; jwt: string | null }
>("/sellerProduct/createProduct", async (args, { dispatch, rejectWithValue }) => {
  const { request, jwt } = args;
  try {
    const response = await api.post(`/sellers/products`, request, {
      headers: {
        Authorization: `Bearer ${jwt}`,
      },
    });
    console.log("create seller product", response.data);
    if(response.data.success){
        dispatch(showSnackbar({ message: translateMessage("Product Created"), severity: "success" }));
        return response.data.data;
    }
    dispatch(showSnackbar({ message: translateMessage(response.data.message || "Failed to create product"), severity: "error" }));
    return rejectWithValue(response.data.message);
  } catch (error: any) {
    const errorMessage = translateMessage(error.response?.data?.message || "Failed to create product");
    dispatch(showSnackbar({ message: errorMessage, severity: "error" }));
    return rejectWithValue(errorMessage);
  }
});

export const deleteProduct = createAsyncThunk<
  number,
  { productId: number; jwt: string | null }
>("/sellerProduct/deleteProduct", async (args, { dispatch, rejectWithValue }) => {
  const { productId, jwt } = args;
  try {
    const response = await api.delete(`/sellers/products/${productId}`, {
      headers: {
        Authorization: `Bearer ${jwt}`,
      },
    });
    if(response.status === 204){
        dispatch(showSnackbar({ message: translateMessage("Product Deleted"), severity: "success" }));
        return productId;
    }
    dispatch(showSnackbar({ message: translateMessage("Failed to delete product"), severity: "error" }));
    return rejectWithValue("Failed to delete product");
  } catch (error: any) {
    const errorMessage = translateMessage(error.response?.data?.message || "Failed to delete product");
    dispatch(showSnackbar({ message: errorMessage, severity: "error" }));
    return rejectWithValue(errorMessage);
  }
});

export const updateProduct = createAsyncThunk<
    Product,
    { productId: number; request: any; jwt: string | null }
>("/sellerProduct/updateProduct", async (args, { dispatch, rejectWithValue }) => {
    const { productId, request, jwt } = args;
    try {
        const response = await api.put(`/sellers/products/${productId}`, request, {
            headers: {
                Authorization: `Bearer ${jwt}`,
            },
        });
        if(response.data.success){
            dispatch(showSnackbar({ message: translateMessage("Product Updated"), severity: "success" }));
            return response.data.data;
        }
        dispatch(showSnackbar({ message: translateMessage(response.data.message || "Failed to update product"), severity: "error" }));
        return rejectWithValue(response.data.message);
    } catch (error: any) {
        const errorMessage = translateMessage(error.response?.data?.message || "Failed to update product");
        dispatch(showSnackbar({ message: errorMessage, severity: "error" }));
        return rejectWithValue(errorMessage);
    }
});

export const updateProductStock = createAsyncThunk<
    Product,
    { productId: number; jwt: string | null }
>("/sellerProduct/updateProductStock", async (args, { dispatch, rejectWithValue }) => {
    const { productId, jwt } = args;
    try {
        const response = await api.patch(`/sellers/products/${productId}/stock`, {}, {
            headers: {
                Authorization: `Bearer ${jwt}`,
            },
        });
        if(response.data.success){
            dispatch(showSnackbar({ message: translateMessage("Product Updated"), severity: "success" }));
            return response.data.data;
        }
        dispatch(showSnackbar({ message: translateMessage(response.data.message || "Failed to update stock"), severity: "error" }));
        return rejectWithValue(response.data.message);
    } catch (error: any) {
        const errorMessage = translateMessage(error.response?.data?.message || "Failed to update stock");
        dispatch(showSnackbar({ message: errorMessage, severity: "error" }));
        return rejectWithValue(errorMessage);
    }
});

interface SellerProductState {
  products: Product[];
  loading: boolean;
  error: string | null | undefined;
}

const initialState: SellerProductState = {
  products: [],
  loading: false,
  error: null,
};

const sellerProductSlice = createSlice({
  name: "sellerProduct",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchSellerProducts.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchSellerProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload;
      })
      .addCase(fetchSellerProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(createProduct.pending, (state) => {
        state.loading = true;
      })
      .addCase(createProduct.fulfilled, (state, action) => {
        state.loading = false;
        state.products.push(action.payload);
      })
      .addCase(createProduct.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.loading = false;
        state.products = state.products.filter(
          (item) => item.id !== action.payload
        );
      })
      .addCase(updateProduct.fulfilled, (state, action) => {
          state.loading = false;
          const index = state.products.findIndex(
              (item) => item.id === action.payload.id
          );
          if (index !== -1) {
              state.products[index] = action.payload;
          }
      })
      .addCase(updateProductStock.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.products.findIndex(
          (item) => item.id === action.payload.id
        );
        if (index !== -1) {
          state.products[index] = action.payload;
        }
      })
      .addCase(logout.fulfilled, (state) => {
          state.products = [];
          state.loading = false;
          state.error = null;
      });
  },
});

export default sellerProductSlice.reducer;
