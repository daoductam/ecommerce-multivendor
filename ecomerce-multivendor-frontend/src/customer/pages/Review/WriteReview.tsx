import React, { useState } from "react";
import {
  Box,
  Button,
  Rating,
  TextField,
  CircularProgress,
} from "@mui/material";
import { useAppDispatch, useAppSelector } from "../../../State/Store";
import { createProductReview } from "../../../State/customer/reviewSlice";

interface WriteReviewProps {
  productId: number;
}

const WriteReview: React.FC<WriteReviewProps> = ({ productId }) => {
  const dispatch = useAppDispatch();
  const { review } = useAppSelector((store) => store);
  const [rating, setRating] = useState<number | null>(0);
  const [reviewText, setReviewText] = useState("");
  const [isExpanded, setIsExpanded] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!rating || rating === 0) {
      return;
    }

    if (!reviewText.trim()) {
      return;
    }

    await dispatch(
      createProductReview({
        productId,
        request: {
          reviewText: reviewText.trim(),
          reviewRating: rating,
        },
      })
    );

    // Reset form
    setRating(0);
    setReviewText("");
    setIsExpanded(false);
  };

  if (!isExpanded) {
    return (
      <Button
        variant="outlined"
        onClick={() => setIsExpanded(true)}
        sx={{ mb: 2 }}
      >
        Viết đánh giá
      </Button>
    );
  }

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      sx={{
        p: 3,
        border: "1px solid #e0e0e0",
        borderRadius: 2,
        mb: 4,
        backgroundColor: "#fafafa",
      }}
    >
      <h3 className="font-semibold mb-3">Viết đánh giá của bạn</h3>

      <div className="mb-4">
        <p className="text-sm text-gray-600 mb-2">Đánh giá của bạn:</p>
        <Rating
          name="rating"
          value={rating}
          onChange={(event, newValue) => {
            setRating(newValue);
          }}
          size="large"
        />
      </div>

      <TextField
        fullWidth
        multiline
        rows={4}
        placeholder="Chia sẻ trải nghiệm của bạn về sản phẩm này..."
        value={reviewText}
        onChange={(e) => setReviewText(e.target.value)}
        sx={{ mb: 2 }}
      />

      <div className="flex gap-2">
        <Button
          type="submit"
          variant="contained"
          disabled={review.loading || !rating || !reviewText.trim()}
          startIcon={
            review.loading ? <CircularProgress size={20} color="inherit" /> : null
          }
        >
          Gửi đánh giá
        </Button>
        <Button
          variant="outlined"
          onClick={() => {
            setIsExpanded(false);
            setRating(0);
            setReviewText("");
          }}
        >
          Hủy
        </Button>
      </div>
    </Box>
  );
};

export default WriteReview;
