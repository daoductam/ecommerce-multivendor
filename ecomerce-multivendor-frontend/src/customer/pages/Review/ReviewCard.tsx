import React from "react";
import { Avatar, IconButton, Rating } from "@mui/material";
import { Delete } from "@mui/icons-material";
import { red } from "@mui/material/colors";
import { Review } from "../../../types/ProductTypes";
import { useAppDispatch } from "../../../State/Store";
import { deleteProductReview } from "../../../State/customer/reviewSlice";

interface ReviewCardProps {
  review: Review;
  currentUserId?: number;
}

const ReviewCard: React.FC<ReviewCardProps> = ({ review, currentUserId }) => {
  const dispatch = useAppDispatch();

  const handleDelete = () => {
    if (window.confirm("Bạn có chắc chắn muốn xóa đánh giá này?")) {
      dispatch(deleteProductReview(review.id));
    }
  };

  // Format date
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("vi-VN", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  // Get user initials for avatar
  const getInitials = (name: string) => {
    if (!name) return "?";
    return name.charAt(0).toUpperCase();
  };

  // Check if current user owns this review
  const isOwner = currentUserId && review.user?.id === currentUserId;

  return (
    <div className="flex justify-between gap-4 py-4">
      <div className="flex gap-4 flex-1">
        <div className="flex-shrink-0">
          <Avatar
            className="text-white"
            sx={{ width: 56, height: 56, bgcolor: "#9155FD" }}
            src={review.user?.profilePicture}
          >
            {getInitials(review.user?.fullName || "U")}
          </Avatar>
        </div>

        <div className="flex-1 space-y-2">
          <div>
            <p className="font-semibold text-lg">
              {review.user?.fullName || "Anonymous"}
            </p>
            <p className="opacity-70 text-sm">{formatDate(review.createdAt)}</p>
          </div>

          <Rating readOnly value={review.rating} precision={0.5} size="small" />
          <p className="mt-2 text-gray-700">{review.reviewText}</p>

          {/* Review Images */}
          {review.images && review.images.length > 0 && (
            <div className="flex gap-2 mt-3 flex-wrap">
              {review.images.map((img, index) => (
                <img
                  key={index}
                  className="w-24 h-24 object-cover rounded"
                  src={img}
                  alt={`Review image ${index + 1}`}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {isOwner && (
        <div className="flex-shrink-0">
          <IconButton onClick={handleDelete}>
            <Delete sx={{ color: red[700] }} />
          </IconButton>
        </div>
      )}
    </div>
  );
};

export default ReviewCard;
