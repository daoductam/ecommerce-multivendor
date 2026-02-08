import React from "react";
import HomeCategoryTable from "./HomeCategoryTable";
import { useAppSelector } from "../../../State/Store";

const ElectronicTable = () => {
  const { admin } = useAppSelector((store) => store);
  return (
    <div>
      <HomeCategoryTable
        data={
          admin.categories?.filter(
            (item) => item.section === "ELECTRIC_CATEGORIES"
          ) || []
        }
        section="ELECTRIC_CATEGORIES"
      />
    </div>
  );
};

export default ElectronicTable;
