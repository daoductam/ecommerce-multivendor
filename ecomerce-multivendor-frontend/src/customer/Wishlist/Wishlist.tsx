import React, { useEffect } from "react";
import WishlistProductCard from "./WishlistProductCard";
import { useAppDispatch, useAppSelector } from "../../State/Store";
import { getWishlistByUserId } from "../../State/customer/wishlistSlice";
import { CircularProgress } from "@mui/material";

const Wishlist = () => {
  const dispatch = useAppDispatch();
  const { wishlist } = useAppSelector((store) => store);

  useEffect(() => {
    dispatch(getWishlistByUserId());
  }, [dispatch]);

  const itemCount = wishlist.wishlist?.products?.length || 0;

  return (
    <div className="min-h-[85vh] p-5 lg:p-20">
      <section>
        <h1 className="text-2xl font-bold">
          My Wishlist <span className="text-gray-600">({itemCount} items)</span>
        </h1>

        {wishlist.loading ? (
          <div className="flex justify-center py-20">
            <CircularProgress />
          </div>
        ) : itemCount > 0 ? (
          <div className="pt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
            {wishlist.wishlist?.products.map((item) => (
              <WishlistProductCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20">
            <p className="text-gray-500 text-lg">Danh sách yêu thích trống</p>
            <p className="text-gray-400 text-sm mt-2">
              Thêm sản phẩm vào danh sách yêu thích để xem sau
            </p>
          </div>
        )}
      </section>
    </div>
  );
};

export default Wishlist;
