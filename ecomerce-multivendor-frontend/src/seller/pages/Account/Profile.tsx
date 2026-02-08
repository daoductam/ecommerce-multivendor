import React, { useEffect } from "react";
import ProfileFieldCard from "../../../component/ProfileFieldCard";
import { Divider } from "@mui/material";
import { useAppDispatch, useAppSelector } from "../../../State/Store";
import { fetchSellerProfile } from "../../../State/seller/sellerSlice";

const Profile = () => {
  const dispatch = useAppDispatch();
  const { seller } = useAppSelector((store) => store);

  useEffect(() => {
    dispatch(fetchSellerProfile(localStorage.getItem("jwt") || ""));
  }, []);

  return (
    <div className="flex justify-center py-10">
      <div className="w-full lg:w-[70%] space-y-10">
        <div>
          <h1 className="text-2xl font-bold text-gray-600 pb-3">
            Thông tin cá nhân
          </h1>
          <div className="space-y-1">
            <ProfileFieldCard keys="Tên" value={seller.profile?.sellerName || ""} />
            <Divider />
            <ProfileFieldCard keys="Email" value={seller.profile?.email || ""} />
            <Divider />
            <ProfileFieldCard keys="SĐT" value={seller.profile?.mobile || ""} />
            <Divider />
            <ProfileFieldCard keys="Mã số thuế (MST)" value={seller.profile?.MST || ""} />
          </div>
        </div>

        <div>
          <h1 className="text-2xl font-bold text-gray-600 pb-3">
            Thông tin kinh doanh
          </h1>
          <div className="space-y-1">
            <ProfileFieldCard keys="Tên công ty" value={seller.profile?.businessDetails?.businessName || ""} />
          </div>
        </div>

        <div>
          <h1 className="text-2xl font-bold text-gray-600 pb-3">
            Địa chỉ lấy hàng
          </h1>
          <div className="space-y-1">
            <ProfileFieldCard 
                keys="Địa chỉ" 
                value={`${seller.profile?.pickupAddress?.streetAddress}, ${seller.profile?.pickupAddress?.ward}, ${seller.profile?.pickupAddress?.district}, ${seller.profile?.pickupAddress?.province}`} 
            />
          </div>
        </div>

        <div>
          <h1 className="text-2xl font-bold text-gray-600 pb-3">
            Thông tin ngân hàng
          </h1>
          <div className="space-y-1">
            <ProfileFieldCard keys="Số tài khoản" value={seller.profile?.bankDetails?.accountNumber || ""} />
            <Divider />
            <ProfileFieldCard keys="Tên ngân hàng" value={seller.profile?.bankDetails?.bankName || ""} />
            <Divider />
            <ProfileFieldCard keys="Chủ tài khoản" value={seller.profile?.bankDetails?.accountHolderName || ""} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
