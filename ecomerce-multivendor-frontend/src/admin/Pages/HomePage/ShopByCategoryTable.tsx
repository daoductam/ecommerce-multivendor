import React from "react";
import HomeCategoryTable from "./HomeCategoryTable";
import { useAppSelector } from "../../../State/Store";

const ShopByCategoryTable = () => {
  const { admin } = useAppSelector((store) => store);
  return (
    <div>
      <HomeCategoryTable
        data={
          admin.categories?.filter(
            (item) => item.section === "SHOP_BY_CATEGORIES"
          ) || []
        }
        section="SHOP_BY_CATEGORIES"
      />
    </div>
  );
};

export default ShopByCategoryTable;
