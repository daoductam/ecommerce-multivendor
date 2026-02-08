import { Divider } from "@mui/material";
import React from "react";
import { Cart } from "../../../types/CartTypes";

interface PricingCartProps {
  cart: Cart | null;
}

const PricingCart: React.FC<PricingCartProps> = ({ cart }) => {
  // Calculate values from cart data
  const totalMrpPrice = cart?.totalMrpPrice || 0;
  const totalSellingPrice = cart?.totalSellingPrice || 0;
  const discount = cart?.discount || 0;
  const couponDiscount = totalMrpPrice - totalSellingPrice - discount;
  const shippingFee = totalSellingPrice > 500000 ? 0 : 30000; // Free shipping over 500k
  const platformFee = 0; // Free platform fee
  const finalTotal = totalSellingPrice + shippingFee + platformFee;

  const formatPrice = (price: number) => {
    return price.toLocaleString("vi-VN") + "đ";
  };

  return (
    <div>
      <div className="space-y-3 p-5">
        {/* Original Price */}
        <div className="flex justify-between items-center">
          <span className="text-gray-600">Tổng tiền hàng</span>
          <span className="font-medium">{formatPrice(totalMrpPrice)}</span>
        </div>

        {/* Product Discount */}
        {discount > 0 && (
          <div className="flex justify-between items-center">
            <span className="text-gray-600">Giảm giá sản phẩm</span>
            <span className="text-green-600 font-medium">-{formatPrice(discount)}</span>
          </div>
        )}

        {/* Coupon Discount */}
        {cart?.couponCode && couponDiscount > 0 && (
          <div className="flex justify-between items-center">
            <span className="text-gray-600">
              Mã giảm giá ({cart.couponCode})
            </span>
            <span className="text-green-600 font-medium">-{formatPrice(couponDiscount)}</span>
          </div>
        )}

        {/* Shipping Fee */}
        <div className="flex justify-between items-center">
          <span className="text-gray-600">Phí vận chuyển</span>
          {shippingFee === 0 ? (
            <span className="text-green-600 font-medium">Miễn phí</span>
          ) : (
            <span className="font-medium">{formatPrice(shippingFee)}</span>
          )}
        </div>

        {/* Platform Fee */}
        <div className="flex justify-between items-center">
          <span className="text-gray-600">Phí nền tảng</span>
          <span className="text-green-600 font-medium">Miễn phí</span>
        </div>

        {/* Free Shipping Note */}
        {totalSellingPrice < 500000 && totalSellingPrice > 0 && (
          <div className="text-xs text-gray-500 bg-gray-50 p-2 rounded">
            💡 Mua thêm {formatPrice(500000 - totalSellingPrice)} để được miễn phí vận chuyển
          </div>
        )}
      </div>

      <Divider />

      {/* Final Total */}
      <div className="flex justify-between items-center p-5">
        <span className="font-semibold text-lg">Tổng thanh toán</span>
        <span className="font-bold text-xl text-primary-color">
          {formatPrice(finalTotal)}
        </span>
      </div>

      {/* Savings Summary */}
      {(discount > 0 || (cart?.couponCode && couponDiscount > 0)) && (
        <div className="px-5 pb-3">
          <div className="text-sm text-green-600 bg-green-50 p-2 rounded text-center">
            🎉 Bạn đã tiết kiệm được {formatPrice(totalMrpPrice - totalSellingPrice)}
          </div>
        </div>
      )}
    </div>
  );
};

export default PricingCart;
