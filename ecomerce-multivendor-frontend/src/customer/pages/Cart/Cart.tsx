import React, { useEffect, useState } from "react";
import CartItem from "./CartItemCard";
import { Close, LocalOffer, ShoppingCart } from "@mui/icons-material";
import { teal } from "@mui/material/colors";
import { Button, IconButton, TextField, CircularProgress, Alert } from "@mui/material";
import PricingCart from "./PricingCart";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../../State/Store";
import { fetchUserCart } from "./../../../State/customer/cartSlice";
import { applyCoupon } from "../../../State/customer/couponSlice";

const Cart = () => {
  const [couponCode, setCouponCode] = useState("");
  const [couponError, setCouponError] = useState<string | null>(null);
  const [applyingCoupon, setApplyingCoupon] = useState(false);
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  
  const { cart } = useAppSelector((store) => store);
  // const { couponApplied, error: couponSliceError } = useAppSelector((store) => store.coupon);

  useEffect(() => {
    const jwt = localStorage.getItem("jwt");
    if (jwt) {
      dispatch(fetchUserCart(jwt));
    }
  }, [dispatch]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCouponCode(e.target.value.toUpperCase());
    setCouponError(null);
  };

  const handleApplyCoupon = async () => {
    const jwt = localStorage.getItem("jwt");
    if (!jwt || !couponCode.trim()) {
      setCouponError("Vui lòng nhập mã giảm giá");
      return;
    }

    if (!cart.cart?.totalSellingPrice) {
      setCouponError("Giỏ hàng trống");
      return;
    }

    setApplyingCoupon(true);
    setCouponError(null);

    try {
      const result = await dispatch(
        applyCoupon({
          apply: "true",
          code: couponCode.trim(),
          orderValue: cart.cart.totalSellingPrice,
          jwt,
        })
      ).unwrap();
      
      // Refetch cart to update prices
      dispatch(fetchUserCart(jwt));
    } catch (error: any) {
      setCouponError(error || "Mã giảm giá không hợp lệ");
    } finally {
      setApplyingCoupon(false);
    }
  };

  const handleRemoveCoupon = async () => {
    const jwt = localStorage.getItem("jwt");
    if (!jwt) return;

    setApplyingCoupon(true);
    try {
      await dispatch(
        applyCoupon({
          apply: "false",
          code: cart.cart?.couponCode || "",
          orderValue: cart.cart?.totalSellingPrice || 0,
          jwt,
        })
      ).unwrap();
      
      setCouponCode("");
      dispatch(fetchUserCart(jwt));
    } catch (error) {
      console.error("Failed to remove coupon", error);
    } finally {
      setApplyingCoupon(false);
    }
  };

  const handleCheckout = () => {
    if (cart.cart?.cartItems?.length === 0) {
      return;
    }
    navigate("/checkout");
  };

  // Loading State
  if (cart.loading && !cart.cart) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="text-center">
          <CircularProgress size={48} />
          <p className="mt-4 text-gray-500">Đang tải giỏ hàng...</p>
        </div>
      </div>
    );
  }

  // Empty Cart State
  if (!cart.cart?.cartItems || cart.cart.cartItems.length === 0) {
    return (
      <div className="flex flex-col justify-center items-center min-h-[60vh] px-4">
        <div className="text-center max-w-md">
          <div className="w-32 h-32 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
            <ShoppingCart sx={{ fontSize: 64, color: "#9ca3af" }} />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            Giỏ hàng trống
          </h2>
          <p className="text-gray-500 mb-6">
            Bạn chưa có sản phẩm nào trong giỏ hàng. Hãy khám phá và thêm sản phẩm yêu thích!
          </p>
          <Button
            variant="contained"
            size="large"
            onClick={() => navigate("/")}
            sx={{ 
              py: 1.5, 
              px: 4,
              borderRadius: 2,
              textTransform: 'none',
              fontSize: '1rem'
            }}
          >
            Tiếp tục mua sắm
          </Button>
        </div>
      </div>
    );
  }

  const hasCouponApplied = !!cart.cart?.couponCode;

  return (
    <div className="pt-10 px-5 sm:px-10 md:px-20 lg:px-40 xl:px-60 min-h-screen pb-10">
      {/* Page Title */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">
          Giỏ hàng của bạn
        </h1>
        <p className="text-gray-500 text-sm mt-1">
          {cart.cart.totalItem} sản phẩm trong giỏ hàng
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Cart Items Section */}
        <div className="lg:col-span-2 space-y-4">
          {cart.cart?.cartItems?.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}

          {/* Continue Shopping */}
          <div className="pt-4">
            <Button
              variant="text"
              onClick={() => navigate("/")}
              sx={{ textTransform: 'none' }}
            >
              ← Tiếp tục mua sắm
            </Button>
          </div>
        </div>

        {/* Pricing Section */}
        <div className="col-span-1 space-y-4">
          {/* Coupon Section */}
          <div className="border rounded-lg bg-white shadow-sm">
            <div className="px-5 py-4 border-b">
              <div className="flex items-center gap-3">
                <LocalOffer sx={{ color: teal[600], fontSize: 20 }} />
                <span className="font-medium text-gray-800">Mã giảm giá</span>
              </div>
            </div>

            <div className="p-4">
              {!hasCouponApplied ? (
                <div className="space-y-3">
                  <div className="flex gap-2">
                    <TextField
                      value={couponCode}
                      onChange={handleChange}
                      placeholder="Nhập mã giảm giá"
                      size="small"
                      variant="outlined"
                      fullWidth
                      disabled={applyingCoupon}
                      sx={{ 
                        '& .MuiOutlinedInput-root': {
                          backgroundColor: '#f9fafb'
                        }
                      }}
                      onKeyPress={(e) => {
                        if (e.key === 'Enter') {
                          handleApplyCoupon();
                        }
                      }}
                    />
                    <Button
                      variant="contained"
                      onClick={handleApplyCoupon}
                      disabled={applyingCoupon || !couponCode.trim()}
                      sx={{ 
                        minWidth: '100px',
                        textTransform: 'none'
                      }}
                    >
                      {applyingCoupon ? (
                        <CircularProgress size={20} color="inherit" />
                      ) : (
                        "Áp dụng"
                      )}
                    </Button>
                  </div>
                  
                  {couponError && (
                    <Alert severity="error" sx={{ py: 0 }}>
                      {couponError}
                    </Alert>
                  )}
                </div>
              ) : (
                <div className="flex items-center justify-between bg-green-50 p-3 rounded-lg">
                  <div className="flex items-center gap-2">
                    <span className="text-green-600 font-medium">
                      Mã "{cart.cart?.couponCode}" đã được áp dụng
                    </span>
                  </div>
                  <IconButton
                    size="small"
                    onClick={handleRemoveCoupon}
                    disabled={applyingCoupon}
                    sx={{ color: '#dc2626' }}
                  >
                    {applyingCoupon ? (
                      <CircularProgress size={16} />
                    ) : (
                      <Close fontSize="small" />
                    )}
                  </IconButton>
                </div>
              )}
            </div>
          </div>

          {/* Price Summary */}
          <div className="border rounded-lg bg-white shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b bg-gray-50">
              <span className="font-medium text-gray-800">Chi tiết thanh toán</span>
            </div>
            
            <PricingCart cart={cart.cart} />
            
            <div className="p-4 pt-0">
              <Button
                onClick={handleCheckout}
                fullWidth
                variant="contained"
                size="large"
                disabled={cart.loading}
                sx={{ 
                  py: 1.5,
                  borderRadius: 2,
                  textTransform: 'none',
                  fontSize: '1rem',
                  fontWeight: 'bold'
                }}
              >
                {cart.loading ? (
                  <CircularProgress size={24} color="inherit" />
                ) : (
                  "Tiến hành thanh toán"
                )}
              </Button>

              {/* Security Note */}
              <p className="text-xs text-gray-400 text-center mt-3">
                🔒 Thanh toán an toàn và bảo mật
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
