import React, { useEffect, useState } from "react";
import StarIcon from "@mui/icons-material/Star";
import { teal } from "@mui/material/colors";
import {
  Button,
  Divider,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  SelectChangeEvent,
  CircularProgress,
} from "@mui/material";
import {
  Add,
  AddShoppingCart,
  Favorite,
  FavoriteBorder,
  LocalShipping,
  Remove,
  Shield,
  Wallet,
  WorkspacePremium,
} from "@mui/icons-material";
import SimilarProduct from "./SimilarProduct";
import ReviewCard from "../Review/ReviewCard";
import { useAppDispatch, useAppSelector } from "../../../State/Store";
import { useParams, useNavigate } from "react-router-dom";
import {
  fetchProductById,
  fetchSimilarProducts,
} from "../../../State/customer/ProductSlice";
import { addItemToCart } from "../../../State/customer/cartSlice";
import {
  addProductToWishlist,
  getWishlistByUserId,
} from "../../../State/customer/wishlistSlice";
import { fetchProductReviews } from "../../../State/customer/reviewSlice";
import { showSnackbar } from "../../../State/SnackbarSlice";
import WriteReview from "../Review/WriteReview";

const ProductDetails = () => {
  const [quantity, setQuantity] = React.useState(1);
  const [selectedSize, setSelectedSize] = useState<string>("");
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { productId } = useParams();
  const { product, auth, cart, wishlist, review } = useAppSelector(
    (store) => store
  );
  const [activeImage, setActiveImage] = useState(0);

  // Parse sizes from product
  const sizes = product.product?.sizes
    ? product.product.sizes.split(",").map((s) => s.trim())
    : [];

  // Check if product is in wishlist
  const isInWishlist = wishlist.wishlist?.products?.some(
    (p) => p.id === product.product?.id
  );

  useEffect(() => {
    if (productId) {
      dispatch(fetchProductById(Number(productId)));
      dispatch(fetchProductReviews(Number(productId)));
    }
  }, [productId, dispatch]);

  useEffect(() => {
    // Fetch similar products when product is loaded
    if (product.product?.category?.categoryId) {
      dispatch(fetchSimilarProducts(product.product.category.categoryId));
    }
  }, [product.product?.category?.categoryId, dispatch]);

  useEffect(() => {
    // Fetch wishlist when user is logged in
    if (auth.jwt) {
      dispatch(getWishlistByUserId());
    }
  }, [auth.jwt, dispatch]);

  const handleActiveImage = (value: number) => () => {
    setActiveImage(value);
  };

  const handleSizeChange = (event: SelectChangeEvent<string>) => {
    setSelectedSize(event.target.value);
  };

  const handleAddToCart = () => {
    if (!auth.jwt) {
      dispatch(
        showSnackbar({
          message: "Vui lòng đăng nhập để thêm vào giỏ hàng",
          severity: "warning",
        })
      );
      navigate("/login");
      return;
    }

    if (!selectedSize && sizes.length > 0) {
      dispatch(
        showSnackbar({
          message: "Vui lòng chọn kích thước sản phẩm",
          severity: "warning",
        })
      );
      return;
    }

    dispatch(
      addItemToCart({
        jwt: auth.jwt,
        request: {
          productId: product.product?.id,
          size: selectedSize || "FREE",
          quantity: quantity,
        },
      })
    );
  };

  const handleAddToWishlist = () => {
    if (!auth.jwt) {
      dispatch(
        showSnackbar({
          message: "Vui lòng đăng nhập để thêm vào yêu thích",
          severity: "warning",
        })
      );
      navigate("/login");
      return;
    }

    if (product.product?.id) {
      dispatch(addProductToWishlist({ productId: product.product.id }));
    }
  };

  // Calculate average rating
  const averageRating =
    review.reviews.length > 0
      ? review.reviews.reduce((acc, r) => acc + r.rating, 0) /
        review.reviews.length
      : 0;

  // Filter similar products to exclude current product
  const similarProducts =
    product.similarProducts?.filter((p) => p.id !== product.product?.id) || [];

  if (product.loading) {
    return (
      <div className="flex justify-center items-center h-[80vh]">
        <CircularProgress />
      </div>
    );
  }

  if (!product.product) {
    return (
      <div className="flex justify-center items-center h-[80vh]">
        <p className="text-xl text-gray-500">Không tìm thấy sản phẩm</p>
      </div>
    );
  }

  return (
    <div className="px-5 lg:px-20 pt-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <section className="flex flex-col lg:flex-row gap-5">
          <div className="w-full lg:w-[15%] flex flex-wrap lg:flex-col gap-3">
            {product.product?.images?.map((item, index) => (
              <img
                key={index}
                onClick={handleActiveImage(index)}
                className={`lg:w-full w-[50px] cursor-pointer rounded-md ${
                  activeImage === index ? "border-2 border-primary-color" : ""
                }`}
                src={item}
                alt=""
              />
            ))}
          </div>

          <div className="w-full lg:w-[85%]">
            <img
              className="w-full rounded-md"
              src={product.product?.images?.[activeImage] || "https://via.placeholder.com/600x800?text=No+Image"}
              alt={product.product?.title}
            />
          </div>
        </section>

        <section>
          <h1 className="font-bold text-lg text-primary-color">
            {product.product?.seller?.businessDetails.businessName}
          </h1>
          <p className="text-gray-500 font-semibold">
            {product.product?.title}
          </p>
          <div className="flex justify-between items-center py-2 border w-[180px] px-3 mt-5">
            <div className="flex gap-1 items-center">
              <span>{averageRating.toFixed(1)}</span>
              <StarIcon sx={{ color: teal[500], fontSize: "17px" }} />
            </div>
            <Divider orientation="vertical" flexItem />
            <span>{review.reviews.length} Đánh Giá</span>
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

            <p className="text-sm">
              Giá đã bao gồm thuế. Miễn phí giao hàng cho đơn hàng từ 100.000đ
              trở lên.
            </p>
          </div>

          <div className="mt-7 space-y-3">
            <div className="flex items-center gap-4">
              <Shield sx={{ color: teal[500] }} />
              <p>Chính hãng & Đảm bảo chất lượng</p>
            </div>
            <div className="flex items-center gap-4">
              <WorkspacePremium sx={{ color: teal[500] }} />
              <p>Hoàn tiền 100% nếu không hài lòng</p>
            </div>
            <div className="flex items-center gap-4">
              <LocalShipping sx={{ color: teal[500] }} />
              <p>Miễn phí vận chuyển và đổi trả</p>
            </div>
            <div className="flex items-center gap-4">
              <Wallet sx={{ color: teal[500] }} />
              <p>Có thể thanh toán khi nhận hàng</p>
            </div>
          </div>

          {/* Size Selection */}
          {sizes.length > 0 && (
            <div className="mt-7">
              <FormControl fullWidth size="small">
                <InputLabel id="size-select-label">Chọn kích thước</InputLabel>
                <Select
                  labelId="size-select-label"
                  id="size-select"
                  value={selectedSize}
                  label="Chọn kích thước"
                  onChange={handleSizeChange}
                >
                  {sizes.map((size) => (
                    <MenuItem key={size} value={size}>
                      {size}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </div>
          )}

          <div className="mt-7 space-y-2">
            <h1>Số lượng</h1>
            <div className="flex items-center gap-2 w-[140px] justify-between">
              <Button
                disabled={quantity === 1}
                onClick={() => setQuantity(quantity - 1)}
              >
                <Remove />
              </Button>
              <span>{quantity}</span>
              <Button onClick={() => setQuantity(quantity + 1)}>
                <Add />
              </Button>
            </div>
          </div>

          <div className="mt-12 flex items-center gap-5">
            <Button
              fullWidth
              variant="contained"
              startIcon={
                cart.loading ? (
                  <CircularProgress size={20} color="inherit" />
                ) : (
                  <AddShoppingCart />
                )
              }
              sx={{ py: "1rem" }}
              onClick={handleAddToCart}
              disabled={cart.loading}
            >
              Thêm vào giỏ
            </Button>

            <Button
              fullWidth
              variant="outlined"
              startIcon={
                wishlist.loading ? (
                  <CircularProgress size={20} />
                ) : isInWishlist ? (
                  <Favorite sx={{ color: "red" }} />
                ) : (
                  <FavoriteBorder />
                )
              }
              sx={{ py: "1rem" }}
              onClick={handleAddToWishlist}
              disabled={wishlist.loading}
            >
              {isInWishlist ? "Đã yêu thích" : "Thêm vào Yêu thích"}
            </Button>
          </div>

          <div className="">
            <p className="mt-5">{product.product?.description}</p>
          </div>

          {/* Reviews Section */}
          <div className="mt-12">
            <h2 className="text-lg font-semibold mb-4">Đánh giá sản phẩm</h2>

            {/* Write Review */}
            {auth.jwt && product.product?.id && (
              <WriteReview productId={product.product.id} />
            )}

            {/* Reviews List */}
            <div className="mt-8 space-y-5">
              {review.loading ? (
                <div className="flex justify-center py-4">
                  <CircularProgress />
                </div>
              ) : review.reviews.length > 0 ? (
                review.reviews.map((r) => (
                  <div key={r.id}>
                    <ReviewCard
                      review={r}
                      currentUserId={auth.user?.id}
                    />
                    <Divider sx={{ mt: 2 }} />
                  </div>
                ))
              ) : (
                <p className="text-gray-500 text-center py-4">
                  Chưa có đánh giá nào cho sản phẩm này
                </p>
              )}
            </div>
          </div>
        </section>
      </div>

      {/* Similar Products */}
      <div className="mt-20">
        <h1 className="text-lg font-bold">Sản phẩm tương tự</h1>
        <div className="pt-5">
          <SimilarProduct products={similarProducts.slice(0, 8)} />
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
