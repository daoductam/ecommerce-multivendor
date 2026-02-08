import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { api } from "../../config/Api";
import { Product } from "../../types/ProductTypes";

const API_URL = "/products";

export const fetchProductById = createAsyncThunk(
  "products/fetchProductById",
  async (productId: Number, { rejectWithValue }) => {
    try {
      const response = await api.get(`${API_URL}/${productId}`);

      const data = response.data;
      console.log("data: " + data);
      if(data.success){
        return data.data;
      }
      return rejectWithValue(data.message);
    } catch (error: any) {
      console.log("error: ", error);
      rejectWithValue(error.message);
    }
  }
);

export const searchProduct = createAsyncThunk(
  "products/searchProduct",
  async (query, { rejectWithValue }) => {
    try {
      const response = await api.get(`${API_URL}/search`, {
        params: {
          query,
        },
      });

      const data = response.data;
      console.log("search product data: ", data);
      if(data.success){
          return data.data;
      }
      return rejectWithValue(data.message);
    } catch (error: any) {
      console.log("error: " + error);
      rejectWithValue(error.message);
    }
  }
);

export const fetchAllProducts = createAsyncThunk<any, any>(
  "products/fetchAllProducts",
  async (params, { rejectWithValue }) => {
    try {
      const response = await api.get(`${API_URL}`, {
        params: {
          ...params,
          pageNumber: params.pageNumber || 0,
        },
      });

      const data = response.data;
      console.log("all product data: ", response);
      if(data.success){
          return data.data;
      }
      return rejectWithValue(data.message);
    } catch (error: any) {
      console.log("error: " + error);
      //   rejectWithValue(error.message);
    }
  }
);

export const fetchSimilarProducts = createAsyncThunk<Product[], string>(
  "products/fetchSimilarProducts",
  async (category, { rejectWithValue }) => {
    try {
      const response = await api.get(`${API_URL}`, {
        params: {
          category,
          pageNumber: 0,
        },
      });

      const data = response.data;
      console.log("similar products data: ", data);
      if (data.success) {
        return data.data.content;
      }
      return rejectWithValue(data.message);
    } catch (error: any) {
      console.log("error: " + error);
      return rejectWithValue(error.message);
    }
  }
);

interface ProductState {
  product: Product | null;
  products: Product[];
  similarProducts: Product[];
  totalPages: number;
  loading: boolean;
  error: string | null | undefined | any;
  searchProduct: Product[];
}

const initialState: ProductState = {
  product: null,
  products: [],
  similarProducts: [],
  totalPages: 1,
  loading: false,
  error: null,
  searchProduct: [],
};

const productSlice = createSlice({
  name: "products",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchProductById.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(fetchProductById.fulfilled, (state, action) => {
      state.loading = false;
      state.product = action.payload;
    });
    builder.addCase(fetchProductById.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });

    builder.addCase(fetchAllProducts.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(fetchAllProducts.fulfilled, (state, action) => {
      state.loading = false;
      state.products = action.payload.content;
      state.totalPages = action.payload.totalPages;
    });
    builder.addCase(fetchAllProducts.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });

    builder.addCase(searchProduct.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(searchProduct.fulfilled, (state, action) => {
      state.loading = false;
      state.products = action.payload;
    });
    builder.addCase(searchProduct.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });

    // Similar products
    builder.addCase(fetchSimilarProducts.pending, (state) => {
      // Don't set loading to true to avoid affecting main product loading
    });
    builder.addCase(fetchSimilarProducts.fulfilled, (state, action) => {
      state.similarProducts = action.payload;
    });
    builder.addCase(fetchSimilarProducts.rejected, (state, action) => {
      state.error = action.payload;
    });
  },
});

export default productSlice.reducer;
