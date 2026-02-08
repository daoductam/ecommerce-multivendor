import React from "react";
import { LocationOn, Phone, Person } from "@mui/icons-material";
import { Address } from "../../../types/UserTypes";

interface UserAddressCardProps {
  item: Address;
  isDefault?: boolean;
}

const UserAddressCard: React.FC<UserAddressCardProps> = ({ item, isDefault }) => {
  return (
    <div className="p-4 bg-white border rounded-lg hover:shadow-sm transition-shadow">
      <div className="space-y-3">
        {/* Name & Default Badge */}
        <div className="flex items-center gap-2">
          <Person sx={{ fontSize: 18, color: '#6b7280' }} />
          <span className="font-semibold text-gray-800">{item.name}</span>
          {isDefault && (
            <span className="text-xs bg-primary-color text-white px-2 py-0.5 rounded-full">
              Mặc định
            </span>
          )}
        </div>
        
        {/* Phone */}
        <div className="flex items-center gap-2">
          <Phone sx={{ fontSize: 18, color: '#6b7280' }} />
          <span className="text-gray-600">{item.mobile}</span>
        </div>
        
        {/* Address */}
        <div className="flex items-start gap-2">
          <LocationOn sx={{ fontSize: 18, color: '#6b7280', mt: 0.25 }} />
          <span className="text-gray-600 text-sm">
            {item.streetAddress}, {item.ward}, {item.district}, {item.province}
          </span>
        </div>
      </div>
    </div>
  );
};

export default UserAddressCard;
