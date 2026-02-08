import React from "react";
import { Product } from "../../types/ProductTypes";
import { Close } from "@mui/icons-material";
import { useAppDispatch } from "../../State/Store";
import { addProductToWishlist } from "../../State/customer/wishlistSlice";
import { teal } from "@mui/material/colors";
import { useNavigate } from "react-router-dom";

const WishlistProductCard = ({ item }: { item: Product }) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent navigation when clicking remove button
    item.id &&
      dispatch(
        addProductToWishlist({
          productId: item.id || 1,
        }),
      );
  };

  const handleNavigate = () => {
    const categoryPath = item.category?.categoryId || "product";
    navigate(`/product-details/${categoryPath}/${encodeURIComponent(item.title)}/${item.id}`);
  };

  return (
    <div className="w-60 relative cursor-pointer" onClick={handleNavigate}>
      <div className="w-full">
        <img src={item.images[0]} className="object-top w-full" alt={item.title} />
      </div>
      <div className="pt-3 space-y-1 ">
        <p className="line-clamp-2">{item.title}</p>
        <div className="price flex items-center gap-3">
          <span className="font-sans text-gray-800">
            {item.sellingPrice?.toLocaleString("vi-VN")}đ
          </span>
          <span className="thin-line-through text-gray-400">
            {item.mrpPrice?.toLocaleString("vi-VN")}đ
          </span>
          <span className="text-primary-color font-semibold">
            {item.discountPercent}%
          </span>
        </div>
      </div>
      <div className="absolute top-1 right-1">
        <button onClick={handleWishlist}>
          <Close
            className="cursor-pointer bg-white rounded-full p-1"
            sx={{ color: teal[500], fontSize: "2rem" }}
          />
        </button>
      </div>
    </div>
  );
};

export default WishlistProductCard;
