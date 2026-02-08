import React, { useEffect, useState } from "react";
import OrderItemCard from "./OrderItemCard";
import { useAppDispatch, useAppSelector } from "../../../State/Store";
import { fetchUserOrderHistory } from "../../../State/customer/orderSlice";
import { CircularProgress, Tabs, Tab, Box } from "@mui/material";
import { ShoppingBag } from "@mui/icons-material";
import { OrderStatus } from "../../../types/OrderTypes";

const Orders = () => {
  const dispatch = useAppDispatch();
  const { order } = useAppSelector((store) => store);
  const [selectedTab, setSelectedTab] = useState(0);

  useEffect(() => {
    dispatch(fetchUserOrderHistory(localStorage.getItem("jwt") || ""));
  }, [dispatch]);

  // Filter orders by status
  const filterOrdersByStatus = (status: string | null) => {
    if (!status) return order.orders;
    return order.orders.filter((o) => o.orderStatus === status);
  };

  const tabConfig = [
    { label: "Tất cả", status: null },
    { label: "Chờ xác nhận", status: OrderStatus.PENDING },
    { label: "Đang giao", status: OrderStatus.SHIPPED },
    { label: "Đã giao", status: OrderStatus.DELIVERED },
    { label: "Đã hủy", status: OrderStatus.CANCELLED },
  ];

  const filteredOrders = filterOrdersByStatus(tabConfig[selectedTab].status);

  // Loading state
  if (order.loading && order.orders.length === 0) {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="text-center">
          <CircularProgress size={40} />
          <p className="mt-4 text-gray-500">Đang tải đơn hàng...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="pb-4">
        <h1 className="text-xl font-bold text-gray-800">Đơn hàng của tôi</h1>
        <p className="text-sm text-gray-500">{order.orders.length} đơn hàng</p>
      </div>

      {/* Status Tabs */}
      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
        <Tabs
          value={selectedTab}
          onChange={(_, newValue) => setSelectedTab(newValue)}
          variant="scrollable"
          scrollButtons="auto"
          sx={{
            '& .MuiTab-root': {
              textTransform: 'none',
              fontWeight: 500,
              minWidth: 'auto',
              px: 2,
            },
          }}
        >
          {tabConfig.map((tab, index) => {
            const count = filterOrdersByStatus(tab.status).length;
            return (
              <Tab
                key={tab.label}
                label={
                  <span className="flex items-center gap-1">
                    {tab.label}
                    {count > 0 && (
                      <span className="bg-gray-200 text-gray-600 text-xs px-1.5 py-0.5 rounded-full">
                        {count}
                      </span>
                    )}
                  </span>
                }
              />
            );
          })}
        </Tabs>
      </Box>

      {/* Orders List */}
      {filteredOrders.length === 0 ? (
        <div className="text-center py-16">
          <div className="w-20 h-20 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
            <ShoppingBag sx={{ fontSize: 40, color: '#9ca3af' }} />
          </div>
          <h3 className="text-lg font-medium text-gray-800 mb-2">
            Chưa có đơn hàng nào
          </h3>
          <p className="text-gray-500">
            {selectedTab === 0
              ? "Bạn chưa đặt đơn hàng nào"
              : `Không có đơn hàng ${tabConfig[selectedTab].label.toLowerCase()}`}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredOrders.map((orderItem) => (
            <OrderItemCard key={orderItem.id} order={orderItem} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;
