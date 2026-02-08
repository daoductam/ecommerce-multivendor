import React from "react";
import HomeCategoryTable from "./HomeCategoryTable";
import { useFormik } from "formik";
import { useAppSelector } from "../../../State/Store";

const DealCategoryTable = () => {
  const { admin } = useAppSelector((store) => store);
  return (
    <div>
      <HomeCategoryTable
        data={
          admin.categories?.filter((item) => item.section === "DEALS") || []
        }
        section="DEALS"
      />
    </div>
  );
};

export default DealCategoryTable;
