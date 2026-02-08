import React from "react";
import { Button, Chip, Divider } from "@mui/material";
import { 
  LocalShipping, 
  CheckCircle, 
  Cancel, 
  Schedule,
  ChevronRight 
} from "@mui/icons-material";
import { Order, OrderStatus } from "../../../types/OrderTypes";
import { useNavigate } from "react-router-dom";

interface OrderItemCardProps {
  order: Order;
}

const OrderItemCard: React.FC<OrderItemCardProps> = ({ order }) => {
  const navigate = useNavigate();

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

  // Get status config
  const getStatusConfig = (status: OrderStatus) => {
    switch (status) {
      case OrderStatus.PENDING:
        return {
          label: "Chờ xác nhận",
          color: "warning" as const,
          icon: <Schedule sx={{ fontSize: 18 }} />,
          bgColor: "bg-amber-50",
          textColor: "text-amber-700",
        };
      case OrderStatus.SHIPPED:
        return {
          label: "Đang giao hàng",
          color: "info" as const,
          icon: <LocalShipping sx={{ fontSize: 18 }} />,
          bgColor: "bg-blue-50",
          textColor: "text-blue-700",
        };
      case OrderStatus.DELIVERED:
        return {
          label: "Đã giao hàng",
          color: "success" as const,
          icon: <CheckCircle sx={{ fontSize: 18 }} />,
          bgColor: "bg-green-50",
          textColor: "text-green-700",
        };
      case OrderStatus.CANCELLED:
        return {
          label: "Đã hủy",
          color: "error" as const,
          icon: <Cancel sx={{ fontSize: 18 }} />,
          bgColor: "bg-red-50",
          textColor: "text-red-700",
        };
      default:
        return {
          label: "Không xác định",
          color: "default" as const,
          icon: <Schedule sx={{ fontSize: 18 }} />,
          bgColor: "bg-gray-50",
          textColor: "text-gray-700",
        };
    }
  };

  const statusConfig = getStatusConfig(order.orderStatus);
  const firstItem = order.orderItems?.[0];
  const remainingItems = order.orderItems?.length - 1;

  return (
    <div className="bg-white rounded-lg border shadow-sm overflow-hidden hover:shadow-md transition-shadow">
      {/* Order Header */}
      <div className={`px-4 py-3 ${statusConfig.bgColor} border-b flex justify-between items-center`}>
        <div className="flex items-center gap-2">
          <span className={statusConfig.textColor}>{statusConfig.icon}</span>
          <div>
            <span className={`font-medium ${statusConfig.textColor}`}>
              {statusConfig.label}
            </span>
            <p className="text-xs text-gray-500">
              Đặt ngày {formatDate(order.orderDate)}
            </p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-xs text-gray-500">Mã đơn: #{order.id}</p>
        </div>
      </div>

      {/* Order Items */}
      <div 
        className="p-4 cursor-pointer"
        onClick={() => navigate(`/account/order/${order.id}/${firstItem?.id}`)}
      >
        {/* First Item */}
        {firstItem && (
          <div className="flex gap-4">
            <div className="flex-shrink-0">
              <img
                className="w-20 h-20 object-cover rounded-lg border"
                src={firstItem.product?.images?.[0] || "https://via.placeholder.com/80"}
                alt={firstItem.product?.title}
              />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-medium text-gray-800 line-clamp-1">
                {firstItem.product?.seller?.businessDetails?.businessName || "Shop"}
              </h3>
              <p className="text-sm text-gray-600 line-clamp-2">
                {firstItem.product?.title}
              </p>
              <div className="flex items-center gap-3 mt-1 text-sm text-gray-500">
                {firstItem.size && (
                  <span className="bg-gray-100 px-2 py-0.5 rounded text-xs">
                    Size: {firstItem.size}
                  </span>
                )}
                <span>x{firstItem.quantity}</span>
              </div>
            </div>
            <div className="text-right flex-shrink-0">
              <p className="font-medium text-gray-900">
                {formatPrice(firstItem.sellingPrice * firstItem.quantity)}đ
              </p>
              {firstItem.mrpPrice > firstItem.sellingPrice && (
                <p className="text-xs text-gray-400 line-through">
                  {formatPrice(firstItem.mrpPrice * firstItem.quantity)}đ
                </p>
              )}
            </div>
          </div>
        )}

        {/* Additional Items Indicator */}
        {remainingItems > 0 && (
          <div className="mt-3 pt-3 border-t border-dashed">
            <p className="text-sm text-gray-500">
              + {remainingItems} sản phẩm khác
            </p>
          </div>
        )}
      </div>

      <Divider />

      {/* Order Footer */}
      <div className="px-4 py-3 flex justify-between items-center bg-gray-50">
        <div>
          <span className="text-sm text-gray-500">Tổng tiền: </span>
          <span className="font-bold text-lg text-gray-900">
            {formatPrice(order.totalSellingPrice || 0)}đ
          </span>
        </div>
        <Button
          variant="outlined"
          size="small"
          endIcon={<ChevronRight />}
          onClick={() => navigate(`/account/order/${order.id}/${firstItem?.id}`)}
          sx={{ textTransform: 'none' }}
        >
          Chi tiết
        </Button>
      </div>
    </div>
  );
};

export default OrderItemCard;
