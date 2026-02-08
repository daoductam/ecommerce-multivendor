import React, { useEffect } from "react";
import ReviewCard from "./ReviewCard";
import { Divider, CircularProgress } from "@mui/material";
import { useParams } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../../State/Store";
import { fetchProductReviews } from "../../../State/customer/reviewSlice";
import { fetchProductById } from "../../../State/customer/ProductSlice";

const Review = () => {
  const dispatch = useAppDispatch();
  const { productId } = useParams();
  const { product, review, auth } = useAppSelector((store) => store);

  useEffect(() => {
    if (productId) {
      dispatch(fetchProductById(Number(productId)));
      dispatch(fetchProductReviews(Number(productId)));
    }
  }, [productId, dispatch]);

  return (
    <div className="p-5 lg:px-20 flex flex-col lg:flex-row gap-20">
      <section className="w-full md:w-1/2 lg:w-[30%] space-y-2">
        <img
          src={product.product?.images?.[0] || "https://via.placeholder.com/300"}
          alt={product.product?.title}
        />
        <div className="">
          <div className="">
            <p className="font-bold text-xl">
              {product.product?.seller?.businessDetails?.businessName || "Shop"}
            </p>
            <p className="text-lg text-gray-500">{product.product?.title}</p>
          </div>

          <div className="">
            <div className="price flex items-center gap-3 mt-5 text-2xl ">
              <span className="font-sans text-gray-800">
                {product.product?.sellingPrice?.toLocaleString("vi-VN")}đ
              </span>
              <span className="line-through text-gray-400">
                {product.product?.mrpPrice?.toLocaleString("vi-VN")}đ
              </span>
              <span className="text-primary-color font-semibold">
                {product.product?.discountPercent}%
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-5 w-full">
        {review.loading ? (
          <div className="flex justify-center py-8">
            <CircularProgress />
          </div>
        ) : review.reviews.length > 0 ? (
          review.reviews.map((r) => (
            <div key={r.id} className="space-y-3">
              <ReviewCard review={r} currentUserId={auth.user?.id} />
              <Divider />
            </div>
          ))
        ) : (
          <p className="text-gray-500 text-center py-8">
            Chưa có đánh giá nào cho sản phẩm này
          </p>
        )}
      </section>
    </div>
  );
};

export default Review;
