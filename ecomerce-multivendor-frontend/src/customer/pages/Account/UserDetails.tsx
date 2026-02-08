import React from "react";
import { Divider, Avatar, Button } from "@mui/material";
import { useAppSelector } from "../../../State/Store";
import { Edit, Email, Phone, Person, AccountCircle } from "@mui/icons-material";

const UserDetails = () => {
  const { auth } = useAppSelector((store) => store);
  const user = auth.user;

  if (!user) return null;

  return (
    <div className="min-h-screen">
       {/* Header */}
       <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-xl font-bold text-gray-800">Hồ sơ của tôi</h1>
          <p className="text-sm text-gray-500">Quản lý thông tin hồ sơ để bảo mật tài khoản</p>
        </div>
        {/* <Button
          variant="outlined"
          startIcon={<Edit />}
          sx={{ textTransform: 'none' }}
        >
          Chỉnh sửa
        </Button> */}
      </div>

      <div className="bg-white rounded-lg border shadow-sm">
        {/* Profile Header Background */}
        <div className="h-32 bg-gradient-to-r from-teal-500 to-emerald-500 rounded-t-lg relative"></div>
        
        <div className="px-6 pb-6">
          {/* Avatar & Name */}
          <div className="relative flex justify-between items-end -mt-12 mb-6">
            <div className="flex items-end gap-4">
              <div className="p-1 bg-white rounded-full">
                <Avatar 
                  src="" 
                  sx={{ width: 96, height: 96, bgcolor: '#0d9488', fontSize: 40 }}
                >
                  {user.fullName?.[0]?.toUpperCase() || <AccountCircle />}
                </Avatar>
              </div>
              <div className="mb-1">
                <h2 className="text-2xl font-bold text-gray-800">{user.fullName}</h2>
                <p className="text-sm text-gray-500">{user.role}</p>
              </div>
            </div>
          </div>

          <Divider sx={{ mb: 4 }} />

          {/* Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-4 bg-gray-50 rounded-lg border flex items-start gap-4">
              <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
                <Person />
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Họ và tên</p>
                <p className="font-semibold text-gray-800">{user.fullName}</p>
              </div>
            </div>

            <div className="p-4 bg-gray-50 rounded-lg border flex items-start gap-4">
              <div className="p-2 bg-green-100 text-green-600 rounded-lg">
                <Email />
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Email</p>
                <p className="font-semibold text-gray-800">{user.email}</p>
              </div>
            </div>

            <div className="p-4 bg-gray-50 rounded-lg border flex items-start gap-4">
              <div className="p-2 bg-orange-100 text-orange-600 rounded-lg">
                <Phone />
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Số điện thoại</p>
                <p className="font-semibold text-gray-800">{user.mobile || "Chưa cập nhật"}</p>
              </div>
            </div>

            {/* Account Status / Other Info */}
            <div className="p-4 bg-gray-50 rounded-lg border flex items-start gap-4">
              <div className="p-2 bg-purple-100 text-purple-600 rounded-lg">
                <AccountCircle />
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Trạng thái</p>
                <p className="font-semibold text-green-600">Đang hoạt động</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDetails;
