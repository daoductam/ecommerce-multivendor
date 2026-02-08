import React, { useState } from "react";
import HomeCategoryTable from "./HomeCategoryTable";
import { Button } from "@mui/material";
import DealTable from "./DealTable";
import DealCategoryTable from "./DealCategoryTable";
import CreateDealForm from "./CreateDealForm";

const tabs = ["Khuyến Mại", "Danh Mục", "Tạo Khuyến Mại"];
const Deal = () => {
  const [activeTab, setActiveTab] = useState("Khuyến Mại");
  return (
    <div>
      <div className="flex gap-4">
        {tabs.map((item) => (
          <Button
            onClick={() => setActiveTab(item)}
            variant={activeTab == item ? "contained" : "outlined"}
          >
            {item}
          </Button>
        ))}
      </div>
      <div className="mt-5">
        {activeTab == "Khuyến Mại" ? (
          <DealTable />
        ) : activeTab == "Danh Mục" ? (
          <DealCategoryTable />
        ) : (
          <div className="mt-5 flex flex-col justify-center items-center h-[70vh  ]">
            <CreateDealForm />
          </div>
        )}
      </div>
    </div>
  );
};

export default Deal;
