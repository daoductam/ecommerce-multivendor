import { Add, Close, Remove } from "@mui/icons-material";
import { Button, Divider, IconButton, CircularProgress } from "@mui/material";
import React from "react";
import { CartItem } from "../../../types/CartTypes";
import { useAppDispatch, useAppSelector } from "../../../State/Store";
import { deleteCartItem, updateCartItem } from "../../../State/customer/cartSlice";
import { useNavigate } from "react-router-dom";

const CartItemCard = ({ item }: { item: CartItem }) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { loading } = useAppSelector((state) => state.cart);

  const handleUpdateQuantity = (value: number) => () => {
    const newQuantity = item.quantity + value;
    
    // Don't allow quantity below 1
    if (newQuantity < 1) return;
    
    dispatch(
      updateCartItem({
        jwt: localStorage.getItem("jwt"),
        cartItemId: item.id,
        cartItem: { quantity: newQuantity },
      }),
    );
  };

  const handleRemoveItem = () => {
    const jwt = localStorage.getItem("jwt");
    if (jwt) {
      dispatch(deleteCartItem({ jwt, cartItemId: item.id }));
    }
  };

  const handleNavigateToProduct = () => {
    const categoryPath = item.product.category?.categoryId || "product";
    navigate(`/product-details/${categoryPath}/${encodeURIComponent(item.product.title)}/${item.product.id}`);
  };

  const formatPrice = (price: number) => {
    return price?.toLocaleString("vi-VN") || "0";
  };

  const totalItemPrice = item.sellingPrice * item.quantity;
  const totalMrpPrice = item.mrpPrice * item.quantity;
  const savings = totalMrpPrice - totalItemPrice;

  return (
    <div className="border rounded-lg relative bg-white shadow-sm hover:shadow-md transition-shadow">
      {/* Remove Button */}
      <div className="absolute top-2 right-2 z-10">
        <IconButton 
          onClick={handleRemoveItem} 
          size="small"
          disabled={loading}
          className="bg-gray-100 hover:bg-red-100"
          sx={{
            backgroundColor: 'rgba(255,255,255,0.9)',
            '&:hover': { backgroundColor: '#fee2e2' }
          }}
        >
          {loading ? (
            <CircularProgress size={16} />
          ) : (
            <Close sx={{ fontSize: 18, color: '#ef4444' }} />
          )}
        </IconButton>
      </div>

      {/* Product Info */}
      <div className="p-4 flex gap-4">
        {/* Product Image */}
        <div 
          className="cursor-pointer flex-shrink-0"
          onClick={handleNavigateToProduct}
        >
          <img
            className="w-[100px] h-[120px] object-cover rounded-md border"
            src={item.product.images?.[0] || "https://via.placeholder.com/100x120?text=No+Image"}
            alt={item.product.title}
          />
        </div>

        {/* Product Details */}
        <div className="flex-1 space-y-2 min-w-0">
          {/* Seller Name */}
          <h3 
            className="font-semibold text-gray-800 cursor-pointer hover:text-primary-color transition-colors"
            onClick={handleNavigateToProduct}
          >
            {item.product.seller?.businessDetails?.businessName || "Shop"}
          </h3>
          
          {/* Product Title */}
          <p 
            className="text-gray-600 text-sm line-clamp-2 cursor-pointer hover:text-gray-800"
            onClick={handleNavigateToProduct}
          >
            {item.product.title}
          </p>

          {/* Size */}
          {item.size && (
            <p className="text-xs text-gray-500">
              <span className="bg-gray-100 px-2 py-1 rounded">Size: {item.size}</span>
            </p>
          )}

          {/* Seller and Return Policy */}
          <div className="flex flex-wrap gap-2 text-xs text-gray-500">
            <span className="bg-blue-50 text-blue-600 px-2 py-1 rounded">
              7 ngày đổi trả
            </span>
            {item.product.inStock ? (
              <span className="bg-green-50 text-green-600 px-2 py-1 rounded">
                Còn hàng
              </span>
            ) : (
              <span className="bg-red-50 text-red-600 px-2 py-1 rounded">
                Hết hàng
              </span>
            )}
          </div>
        </div>
      </div>

      <Divider />

      {/* Quantity and Price Section */}
      <div className="flex justify-between items-center px-4 py-3">
        {/* Quantity Controls */}
        <div className="flex items-center gap-1">
          <Button 
            size="small"
            variant="outlined"
            onClick={handleUpdateQuantity(-1)}
            disabled={loading || item.quantity <= 1}
            sx={{ 
              minWidth: '36px', 
              height: '36px',
              borderColor: '#e5e7eb',
              '&:hover': { borderColor: '#9ca3af' }
            }}
          >
            <Remove sx={{ fontSize: 18 }} />
          </Button>
          
          <span className="w-12 text-center font-medium text-lg">
            {item.quantity}
          </span>
          
          <Button 
            size="small"
            variant="outlined"
            onClick={handleUpdateQuantity(1)}
            disabled={loading}
            sx={{ 
              minWidth: '36px', 
              height: '36px',
              borderColor: '#e5e7eb',
              '&:hover': { borderColor: '#9ca3af' }
            }}
          >
            <Add sx={{ fontSize: 18 }} />
          </Button>
        </div>

        {/* Price */}
        <div className="text-right">
          <p className="text-lg font-bold text-gray-900">
            {formatPrice(totalItemPrice)}đ
          </p>
          {savings > 0 && (
            <p className="text-xs text-gray-400 line-through">
              {formatPrice(totalMrpPrice)}đ
            </p>
          )}
          {savings > 0 && (
            <p className="text-xs text-green-600">
              Tiết kiệm {formatPrice(savings)}đ
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default CartItemCard;
