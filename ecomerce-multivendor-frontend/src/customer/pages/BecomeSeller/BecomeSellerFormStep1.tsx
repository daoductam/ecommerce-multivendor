import { Box, TextField } from "@mui/material";
import React from "react";

const BecomeSellerFormStep1 = ({ formik }: any) => {
  return (
    <Box>
      <p className="text-xl font-bold text-center pb-9">Chi tiết Liên hệ</p>
      <div className="space-y-9">
        <TextField
          fullWidth
          name="mobile"
          label="SĐT"
          value={formik.values.mobile}
          onChange={formik.handleChange}
          error={formik.touched.mobile && Boolean(formik.errors.mobile)}
          helperText={formik.touched.mobile && formik.errors.mobile}
        />
        <TextField
          fullWidth
          name="MST"
          label="Mã số thuế"
          value={formik.values.MST}
          onChange={formik.handleChange}
          error={formik.touched.MST && Boolean(formik.errors.MST)}
          helperText={formik.touched.MST && formik.errors.MST}
        />
      </div>
    </Box>
  );
};

export default BecomeSellerFormStep1;
