import React from "react";
import HomeCategoryTable from "./HomeCategoryTable";
import { useAppSelector } from "../../../State/Store";

const GridTable = () => {
  const { admin } = useAppSelector((store) => store);
  return (
    <div>
      <HomeCategoryTable
        data={
          admin.categories?.filter((item) => item.section === "GRID") || []
        }
        section="GRID"
      />
    </div>
  );
};

export default GridTable;
