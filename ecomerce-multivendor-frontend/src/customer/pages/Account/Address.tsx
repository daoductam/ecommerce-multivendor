import React from "react";
import { Button } from "@mui/material";
import { Add, LocationOn } from "@mui/icons-material";
import { useAppSelector } from "../../../State/Store";
import UserAddressCard from "./UserAddressCard";

const Address = () => {
  const { auth } = useAppSelector((store) => store);
  const addresses = auth.user?.addresses || [];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <div>
          <h1 className="text-xl font-bold text-gray-800">Địa chỉ của tôi</h1>
          <p className="text-sm text-gray-500">{addresses.length} địa chỉ</p>
        </div>
        {/* TODO: Add new address functionality */}
        {/* <Button
          variant="contained"
          startIcon={<Add />}
          sx={{ textTransform: 'none' }}
        >
          Thêm địa chỉ
        </Button> */}
      </div>

      {/* Address List */}
      {addresses.length === 0 ? (
        <div className="text-center py-16">
          <div className="w-20 h-20 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
            <LocationOn sx={{ fontSize: 40, color: '#9ca3af' }} />
          </div>
          <h3 className="text-lg font-medium text-gray-800 mb-2">
            Chưa có địa chỉ nào
          </h3>
          <p className="text-gray-500 mb-4">
            Thêm địa chỉ giao hàng để đặt hàng nhanh hơn
          </p>
          {/* <Button
            variant="outlined"
            startIcon={<Add />}
            sx={{ textTransform: 'none' }}
          >
            Thêm địa chỉ đầu tiên
          </Button> */}
        </div>
      ) : (
        <div className="space-y-3">
          {addresses.map((item, index) => (
            <UserAddressCard 
              key={item.id} 
              item={item} 
              isDefault={index === 0}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Address;
