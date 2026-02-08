import { TextField } from "@mui/material";
import React from "react";
interface BecomeSellerFormStep2Props {
  formik: any;
}

const BecomeSellerFormStep3: React.FC<BecomeSellerFormStep2Props> = ({
  formik,
}) => {
  return (
    <div className="space-y-5">
      <TextField
        fullWidth
        name="bankDetails.accountNumber"
        label="Số tài khoản"
        value={formik.values.bankDetails.accountNumber}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        error={
          formik.touched.bankDetails?.accountNumber &&
          Boolean(formik.errors.bankDetails?.accountNumber)
        }
        helperText={
          formik.touched.bankDetails?.accountNumber &&
          formik.errors.bankDetails?.accountNumber
        }
      />

      <TextField
        fullWidth
        name="bankDetails.accountHolderName"
        label="Tên chủ tài khoản"
        value={formik.values.bankDetails.accountHolderName}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        error={
          formik.touched.bankDetails?.accountHolderName &&
          Boolean(formik.errors.bankDetails?.accountHolderName)
        }
        helperText={
          formik.touched.bankDetails?.accountHolderName &&
          formik.errors.bankDetails?.accountHolderName
        }
      />

      <TextField
        fullWidth
        name="bankDetails.bankName"
        label="Tên ngân hàng"
        value={formik.values.bankDetails.bankName}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        error={
          formik.touched.bankDetails?.bankName &&
          Boolean(formik.errors.bankDetails?.bankName)
        }
        helperText={
          formik.touched.bankDetails?.bankName &&
          formik.errors.bankDetails?.bankName
        }
      />
    </div>
  );
};
export default BecomeSellerFormStep3;
