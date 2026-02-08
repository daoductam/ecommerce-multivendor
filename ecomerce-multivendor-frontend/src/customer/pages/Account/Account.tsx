import { Divider } from "@mui/material";
import React from "react";
import { Route, Routes, useLocation, useNavigate } from "react-router-dom";
import { 
  ShoppingBag, 
  Person, 
  CreditCard, 
  LocationOn, 
  Logout 
} from "@mui/icons-material";
import Orders from "./Orders";
import OrderDetails from "./OrderDetails";
import UserDetails from "./UserDetails";
import Address from "./Address";
import { useAppDispatch, useAppSelector } from "../../../State/Store";
import { logout } from "../../../State/AuthSlice";

const menu = [
  { name: "Đơn hàng", path: "/account/orders", icon: ShoppingBag },
  { name: "Hồ sơ", path: "/account", icon: Person },
  { name: "Thẻ đã lưu", path: "/account/saved-card", icon: CreditCard },
  { name: "Địa chỉ", path: "/account/addresses", icon: LocationOn },
  { name: "Đăng xuất", path: "/", icon: Logout },
];

const Account = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useAppDispatch();
  const { auth } = useAppSelector((store) => store);

  const handleClick = (item: any) => {
    if (item.path === "/") {
      dispatch(logout(navigate));
    }
    navigate(item.path);
  };

  // Check if current path is active (for nested routes like /account/order/123)
  const isActive = (path: string) => {
    if (path === "/account/orders") {
      return location.pathname.startsWith("/account/order");
    }
    return location.pathname === path;
  };

  return (
    <div className="px-5 lg:px-52 min-h-screen mt-10">
      {/* User Name Header */}
      <div className="mb-4">
        <h1 className="text-2xl font-bold text-gray-800">{auth.user?.fullName}</h1>
        <p className="text-sm text-gray-500">{auth.user?.email}</p>
      </div>
      
      <Divider />
      
      <div className="grid grid-cols-1 md:grid-cols-3 lg:min-h-[78vh]">
        {/* Sidebar Menu */}
        <section className="col-span-1 lg:border-r lg:pr-5 py-5 h-full">
          <div className="space-y-1">
            {menu.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.path);
              
              return (
                <div
                  onClick={() => handleClick(item)}
                  key={item.name}
                  className={`
                    flex items-center gap-3 py-3 px-4 rounded-lg cursor-pointer transition-all
                    ${active
                      ? "bg-primary-color text-white"
                      : "hover:bg-gray-100 text-gray-700"
                    }
                  `}
                >
                  <Icon sx={{ fontSize: 20 }} />
                  <span className="font-medium">{item.name}</span>
                </div>
              );
            })}
          </div>
        </section>

        {/* Main Content */}
        <section className="lg:col-span-2 lg:pl-5 py-5">
          <Routes>
            <Route path="/" element={<UserDetails />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/order/:orderId/:OrderItemId" element={<OrderDetails />} />
            <Route path="/addresses" element={<Address />} />
          </Routes>
        </section>
      </div>
    </div>
  );
};

export default Account;
