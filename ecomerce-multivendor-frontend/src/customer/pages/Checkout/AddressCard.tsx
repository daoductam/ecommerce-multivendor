import { Radio } from "@mui/material";
import { LocationOn, Phone, Person } from "@mui/icons-material";
import React from "react";
import { Address } from "../../../types/UserTypes";

interface AddressCardProps {
  item: Address;
  selectedValue: number;
  handleChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

const AddressCard = ({ item, selectedValue, handleChange }: AddressCardProps) => {
  const isSelected = selectedValue === item.id;
  
  return (
    <div 
      className={`p-4 border rounded-lg cursor-pointer transition-all ${
        isSelected 
          ? 'border-primary-color bg-teal-50 shadow-sm' 
          : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
      }`}
      onClick={() => {
        // Create a synthetic event to trigger the radio change
        const event = {
          target: { value: String(item.id) }
        } as React.ChangeEvent<HTMLInputElement>;
        handleChange(event);
      }}
    >
      <div className="flex items-start gap-3">
        <Radio
          checked={isSelected}
          onChange={handleChange}
          value={item.id}
          name="address-radio"
          sx={{ 
            p: 0, 
            mt: 0.5,
            '&.Mui-checked': {
              color: 'primary.main',
            }
          }}
        />
        
        <div className="flex-1 space-y-2">
          {/* Name */}
          <div className="flex items-center gap-2">
            <Person sx={{ fontSize: 18, color: '#6b7280' }} />
            <span className="font-semibold text-gray-800">{item.name}</span>
            {isSelected && (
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
    </div>
  );
};

export default AddressCard;
