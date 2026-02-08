import { TextField } from "@mui/material";
import React from "react";

interface BecomeSellerFormStep2Props {
  formik: any;
}

const BecomeSellerFormStep4: React.FC<BecomeSellerFormStep2Props> = ({
  formik,
}) => {
  return (
    <div className="space-y-5">
      <TextField
        fullWidth
        name="businessDetails.businessName"
        label="Tên doanh nghiệp"
        value={formik.values.businessDetails.businessName}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        error={
          formik.touched?.businessDetails?.businessName &&
          Boolean(formik.errors?.businessDetails?.businessName)
        }
        helperText={
          formik.touched?.businessDetails?.businessName &&
          formik.errors?.businessDetails?.businessName
        }
      />

      <TextField
        fullWidth
        name="sellerName"
        label="Tên người bán"
        value={formik.values.sellerName}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        error={formik.touched?.sellerName && Boolean(formik.errors?.sellerName)}
        helperText={formik.touched?.sellerName && formik.errors?.sellerName}
      />

      <TextField
        fullWidth
        name="email"
        label="Địa chỉ Email"
        value={formik.values.email}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        error={formik.touched.email && Boolean(formik.errors.email)}
        helperText={formik.touched.email && formik.errors.email}
      />

      <TextField
        fullWidth
        name="password"
        label="Mật khẩu"
        value={formik.values.password}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        error={formik.touched?.password && Boolean(formik.errors?.password)}
        helperText={formik.touched?.password && formik.errors?.password}
      />
    </div>
  );
};

export default BecomeSellerFormStep4;
