import React, { useEffect, useState } from "react";
import { 
  Box, 
  Button, 
  Divider, 
  CircularProgress, 
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import { useNavigate, useParams } from "react-router-dom";
import OrderStepper from "./OrderStepper";
import { 
  Payments, 
  LocalShipping, 
  Phone, 
  Person,
  ArrowBack,
  Cancel,
} from "@mui/icons-material";
import { useAppDispatch, useAppSelector } from "../../../State/Store";
import {
  fetchOrderById,
  fetchOrderItemById,
  cancelOrder,
} from "../../../State/customer/orderSlice";
import { OrderStatus } from "../../../types/OrderTypes";

const OrderDetails = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { orderId, OrderItemId } = useParams();
  const { order } = useAppSelector((store) => store);
  const [showCancelDialog, setShowCancelDialog] = useState(false);
  const [cancelling, setCancelling] = useState(false);

  useEffect(() => {
    const jwt = localStorage.getItem("jwt") || "";
    dispatch(fetchOrderById({ orderId: Number(orderId), jwt }));
    dispatch(fetchOrderItemById({ orderItemId: Number(OrderItemId), jwt }));
  }, [dispatch, orderId, OrderItemId]);

  // Format date
  const formatDate = (dateString: string) => {
    if (!dateString) return "N/A";
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString("vi-VN", {
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return dateString;
    }
  };

  // Format price
  const formatPrice = (price: number) => {
    return price?.toLocaleString("vi-VN") || "0";
  };

  // Handle cancel order
  const handleCancelOrder = async () => {
    setCancelling(true);
    try {
      await dispatch(cancelOrder(orderId)).unwrap();
      setShowCancelDialog(false);
    } catch (error) {
      console.error("Failed to cancel order:", error);
    } finally {
      setCancelling(false);
    }
  };

  // Check if order can be cancelled
  const canCancel = order.currentOrder?.orderStatus === OrderStatus.PENDING;
  const isCancelled = order.currentOrder?.orderStatus === OrderStatus.CANCELLED;

  // Loading state
  if (order.loading && !order.currentOrder) {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="text-center">
          <CircularProgress size={40} />
          <p className="mt-4 text-gray-500">Đang tải chi tiết đơn hàng...</p>
        </div>
      </div>
    );
  }

  if (!order.currentOrder) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-500">Không tìm thấy đơn hàng</p>
        <Button
          startIcon={<ArrowBack />}
          onClick={() => navigate("/account/orders")}
          sx={{ mt: 2, textTransform: 'none' }}
        >
          Quay lại
        </Button>
      </div>
    );
  }

  const currentItem = order.orderItem;
  const savings = currentItem 
    ? (currentItem.mrpPrice - currentItem.sellingPrice) * currentItem.quantity 
    : 0;

  return (
    <Box className="space-y-6 pb-10">
      {/* Back Button */}
      <Button
        startIcon={<ArrowBack />}
        onClick={() => navigate("/account/orders")}
        sx={{ textTransform: 'none' }}
      >
        Quay lại danh sách đơn hàng
      </Button>

      {/* Order ID & Date */}
      <div className="bg-white rounded-lg border p-4">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-lg font-bold text-gray-800">
              Đơn hàng #{order.currentOrder.id}
            </h1>
            <p className="text-sm text-gray-500">
              Đặt ngày {formatDate(order.currentOrder.orderDate)}
            </p>
          </div>
          {isCancelled && (
            <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-medium">
              Đã hủy
            </span>
          )}
        </div>
      </div>

      {/* Product Info */}
      <div className="bg-white rounded-lg border overflow-hidden">
        <div className="p-4 bg-gray-50 border-b">
          <h2 className="font-semibold text-gray-800">Thông tin sản phẩm</h2>
        </div>
        <div className="p-4 flex gap-4">
          <img
            className="w-24 h-24 object-cover rounded-lg border"
            src={currentItem?.product?.images?.[0] || "https://via.placeholder.com/100"}
            alt={currentItem?.product?.title}
          />
          <div className="flex-1">
            <h3 className="font-medium text-gray-800">
              {currentItem?.product?.seller?.businessDetails?.businessName || "Shop"}
            </h3>
            <p className="text-gray-600 text-sm line-clamp-2">
              {currentItem?.product?.title}
            </p>
            <div className="flex items-center gap-3 mt-2 text-sm">
              {currentItem?.size && (
                <span className="bg-gray-100 px-2 py-0.5 rounded text-xs">
                  Size: {currentItem.size}
                </span>
              )}
              <span className="text-gray-500">x{currentItem?.quantity}</span>
            </div>
            <div className="mt-2">
              <span className="font-bold text-lg text-gray-900">
                {formatPrice(currentItem?.sellingPrice || 0)}đ
              </span>
              {currentItem && currentItem.mrpPrice > currentItem.sellingPrice && (
                <span className="ml-2 text-sm text-gray-400 line-through">
                  {formatPrice(currentItem.mrpPrice)}đ
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Other Items */}
        {order.currentOrder.orderItems.length > 1 && (
          <div className="px-4 pb-4">
            <Divider sx={{ my: 2 }} />
            <p className="text-sm text-gray-500 mb-3">Sản phẩm khác trong đơn:</p>
            <div className="space-y-3">
              {order.currentOrder.orderItems
                .filter((item) => item.id !== currentItem?.id)
                .map((item) => (
                  <div 
                    key={item.id} 
                    className="flex gap-3 p-2 rounded-lg bg-gray-50 cursor-pointer hover:bg-gray-100 transition-colors"
                    onClick={() => navigate(`/account/order/${order.currentOrder?.id}/${item.id}`)}
                  >
                    <img
                      className="w-12 h-12 object-cover rounded"
                      src={item.product?.images?.[0] || "https://via.placeholder.com/50"}
                      alt={item.product?.title}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium line-clamp-1">{item.product?.title}</p>
                      <p className="text-xs text-gray-500">
                        {item.size && `Size: ${item.size} • `}x{item.quantity}
                      </p>
                    </div>
                    <span className="text-sm font-medium">
                      {formatPrice(item.sellingPrice)}đ
                    </span>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* Write Review Button */}
        {order.currentOrder.orderStatus === OrderStatus.DELIVERED && (
          <div className="px-4 pb-4">
            <Button
              variant="outlined"
              fullWidth
              onClick={() => navigate(`/reviews/${currentItem?.product?.id}/create`)}
              sx={{ textTransform: 'none' }}
            >
              Viết đánh giá
            </Button>
          </div>
        )}
      </div>

      {/* Order Status Stepper */}
      {!isCancelled && (
        <div className="bg-white rounded-lg border overflow-hidden">
          <div className="p-4 bg-gray-50 border-b">
            <h2 className="font-semibold text-gray-800">Trạng thái đơn hàng</h2>
          </div>
          <div className="p-4">
            <OrderStepper orderStatus={order.currentOrder.orderStatus} />
          </div>
        </div>
      )}

      {/* Shipping Address */}
      <div className="bg-white rounded-lg border overflow-hidden">
        <div className="p-4 bg-gray-50 border-b flex items-center gap-2">
          <LocalShipping className="text-primary-color" />
          <h2 className="font-semibold text-gray-800">Địa chỉ giao hàng</h2>
        </div>
        <div className="p-4 space-y-2">
          <div className="flex items-center gap-2">
            <Person sx={{ fontSize: 18, color: '#6b7280' }} />
            <span className="font-medium">{order.currentOrder.shippingAddress?.name}</span>
          </div>
          <div className="flex items-center gap-2">
            <Phone sx={{ fontSize: 18, color: '#6b7280' }} />
            <span>{order.currentOrder.shippingAddress?.mobile}</span>
          </div>
          <p className="text-gray-600 text-sm pl-6">
            {order.currentOrder.shippingAddress?.streetAddress},{" "}
            {order.currentOrder.shippingAddress?.ward},{" "}
            {order.currentOrder.shippingAddress?.district},{" "}
            {order.currentOrder.shippingAddress?.province}
          </p>
        </div>
      </div>

      {/* Payment Summary */}
      <div className="bg-white rounded-lg border overflow-hidden">
        <div className="p-4 bg-gray-50 border-b flex items-center gap-2">
          <Payments className="text-primary-color" />
          <h2 className="font-semibold text-gray-800">Thông tin thanh toán</h2>
        </div>
        <div className="p-4 space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Tổng tiền hàng</span>
            <span>{formatPrice(order.currentOrder.totalMrpPrice)}đ</span>
          </div>
          {savings > 0 && (
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Giảm giá</span>
              <span className="text-green-600">-{formatPrice(savings)}đ</span>
            </div>
          )}
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Phí vận chuyển</span>
            <span className="text-green-600">Miễn phí</span>
          </div>
          <Divider />
          <div className="flex justify-between font-bold">
            <span>Tổng thanh toán</span>
            <span className="text-lg text-primary-color">
              {formatPrice(order.currentOrder.totalSellingPrice || 0)}đ
            </span>
          </div>

          {/* Payment Method */}
          <div className="bg-teal-50 p-3 rounded-lg flex items-center gap-2 mt-3">
            <Payments sx={{ color: '#0d9488' }} />
            <span className="text-sm text-teal-700">
              {order.currentOrder.paymentDetails?.method === "COD" 
                ? "Thanh toán khi nhận hàng (COD)"
                : "Đã thanh toán online"}
            </span>
          </div>
        </div>
      </div>

      {/* Seller Info */}
      <div className="bg-white rounded-lg border overflow-hidden">
        <div className="p-4 text-sm">
          <p>
            <strong>Được bán bởi: </strong>
            <span className="text-primary-color">
              {currentItem?.product?.seller?.businessDetails?.businessName}
            </span>
          </p>
        </div>
      </div>

      {/* Cancel Order Button */}
      {canCancel && (
        <div className="bg-white rounded-lg border p-4">
          <Button
            variant="outlined"
            color="error"
            fullWidth
            startIcon={<Cancel />}
            onClick={() => setShowCancelDialog(true)}
            sx={{ py: 1.5, textTransform: 'none' }}
          >
            Hủy đơn hàng
          </Button>
          <p className="text-xs text-gray-500 text-center mt-2">
            Bạn chỉ có thể hủy đơn hàng khi đang ở trạng thái "Chờ xác nhận"
          </p>
        </div>
      )}

      {/* Cancel Confirmation Dialog */}
      <Dialog open={showCancelDialog} onClose={() => setShowCancelDialog(false)}>
        <DialogTitle>Xác nhận hủy đơn hàng</DialogTitle>
        <DialogContent>
          <p>Bạn có chắc chắn muốn hủy đơn hàng #{orderId}?</p>
          <p className="text-sm text-gray-500 mt-2">
            Hành động này không thể hoàn tác.
          </p>
        </DialogContent>
        <DialogActions>
          <Button 
            onClick={() => setShowCancelDialog(false)}
            disabled={cancelling}
          >
            Không
          </Button>
          <Button 
            onClick={handleCancelOrder}
            color="error"
            variant="contained"
            disabled={cancelling}
          >
            {cancelling ? <CircularProgress size={20} /> : "Hủy đơn hàng"}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default OrderDetails;
