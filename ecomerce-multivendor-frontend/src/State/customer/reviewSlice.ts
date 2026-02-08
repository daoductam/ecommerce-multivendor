import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { api } from "../../config/Api";
import { Review } from "../../types/ProductTypes";
import { showSnackbar } from "../SnackbarSlice";
import { translateMessage } from "../../Util/TranslateMessage";

interface ReviewState {
  reviews: Review[];
  loading: boolean;
  error: string | null;
}

const initialState: ReviewState = {
  reviews: [],
  loading: false,
  error: null,
};

const API_URL = "/api/review";

export interface CreateReviewRequest {
  reviewText: string;
  reviewRating: number;
  reviewImages?: string[];
}

export const fetchProductReviews = createAsyncThunk<Review[], number>(
  "review/fetchProductReviews",
  async (productId, { rejectWithValue }) => {
    try {
      const response = await api.get(`${API_URL}/products/${productId}/reviews`);
      if (response.data.success) {
        return response.data.data;
      }
      return rejectWithValue(response.data.message);
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch reviews"
      );
    }
  }
);

export const createProductReview = createAsyncThunk<
  Review,
  { productId: number; request: CreateReviewRequest }
>(
  "review/createProductReview",
  async ({ productId, request }, { dispatch, rejectWithValue }) => {
    try {
      const jwt = localStorage.getItem("jwt");
      const response = await api.post(
        `${API_URL}/products/${productId}/reviews`,
        request,
        {
          headers: {
            Authorization: `Bearer ${jwt}`,
          },
        }
      );
      if (response.data.success) {
        dispatch(
          showSnackbar({
            message: translateMessage("Review created successfully"),
            severity: "success",
          })
        );
        return response.data.data;
      }
      dispatch(
        showSnackbar({
          message: translateMessage(response.data.message || "Failed to create review"),
          severity: "error",
        })
      );
      return rejectWithValue(response.data.message);
    } catch (error: any) {
      const errorMessage = translateMessage(
        error.response?.data?.message || "Failed to create review"
      );
      dispatch(showSnackbar({ message: errorMessage, severity: "error" }));
      return rejectWithValue(errorMessage);
    }
  }
);

export const updateProductReview = createAsyncThunk<
  Review,
  { reviewId: number; request: CreateReviewRequest }
>(
  "review/updateProductReview",
  async ({ reviewId, request }, { dispatch, rejectWithValue }) => {
    try {
      const jwt = localStorage.getItem("jwt");
      const response = await api.patch(`${API_URL}/reviews/${reviewId}`, request, {
        headers: {
          Authorization: `Bearer ${jwt}`,
        },
      });
      if (response.data.success) {
        dispatch(
          showSnackbar({
            message: translateMessage("Review updated successfully"),
            severity: "success",
          })
        );
        return response.data.data;
      }
      dispatch(
        showSnackbar({
          message: translateMessage(response.data.message || "Failed to update review"),
          severity: "error",
        })
      );
      return rejectWithValue(response.data.message);
    } catch (error: any) {
      const errorMessage = translateMessage(
        error.response?.data?.message || "Failed to update review"
      );
      dispatch(showSnackbar({ message: errorMessage, severity: "error" }));
      return rejectWithValue(errorMessage);
    }
  }
);

export const deleteProductReview = createAsyncThunk<number, number>(
  "review/deleteProductReview",
  async (reviewId, { dispatch, rejectWithValue }) => {
    try {
      const jwt = localStorage.getItem("jwt");
      const response = await api.delete(`${API_URL}/reviews/${reviewId}`, {
        headers: {
          Authorization: `Bearer ${jwt}`,
        },
      });
      if (response.data.success) {
        dispatch(
          showSnackbar({
            message: translateMessage("Review deleted successfully"),
            severity: "success",
          })
        );
        return reviewId;
      }
      dispatch(
        showSnackbar({
          message: translateMessage(response.data.message || "Failed to delete review"),
          severity: "error",
        })
      );
      return rejectWithValue(response.data.message);
    } catch (error: any) {
      const errorMessage = translateMessage(
        error.response?.data?.message || "Failed to delete review"
      );
      dispatch(showSnackbar({ message: errorMessage, severity: "error" }));
      return rejectWithValue(errorMessage);
    }
  }
);

const reviewSlice = createSlice({
  name: "review",
  initialState,
  reducers: {
    resetReviewState: (state) => {
      state.reviews = [];
      state.loading = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // Fetch reviews
    builder.addCase(fetchProductReviews.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(
      fetchProductReviews.fulfilled,
      (state, action: PayloadAction<Review[]>) => {
        state.reviews = action.payload;
        state.loading = false;
      }
    );
    builder.addCase(fetchProductReviews.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });

    // Create review
    builder.addCase(createProductReview.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(
      createProductReview.fulfilled,
      (state, action: PayloadAction<Review>) => {
        state.reviews.unshift(action.payload);
        state.loading = false;
      }
    );
    builder.addCase(createProductReview.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });

    // Update review
    builder.addCase(updateProductReview.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(
      updateProductReview.fulfilled,
      (state, action: PayloadAction<Review>) => {
        const index = state.reviews.findIndex((r) => r.id === action.payload.id);
        if (index !== -1) {
          state.reviews[index] = action.payload;
        }
        state.loading = false;
      }
    );
    builder.addCase(updateProductReview.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });

    // Delete review
    builder.addCase(deleteProductReview.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(
      deleteProductReview.fulfilled,
      (state, action: PayloadAction<number>) => {
        state.reviews = state.reviews.filter((r) => r.id !== action.payload);
        state.loading = false;
      }
    );
    builder.addCase(deleteProductReview.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });
  },
});

export const { resetReviewState } = reviewSlice.actions;
export default reviewSlice.reducer;
