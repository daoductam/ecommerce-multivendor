import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { useFormik } from "formik";
import React from "react";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { Box, Button, Grid, TextField, Alert } from "@mui/material";
import { Dayjs } from "dayjs";

import { createCoupon } from "../../../State/admin/AdminCouponSlice";
import { useAppDispatch, useAppSelector } from "../../../State/Store";

interface CouponFormValues {
  code: string;
  discountPercentTage: number;
  validityStartDate: Dayjs | null;
  validityEndDate: Dayjs | null;
  minimumOrderValue: number;
}
const AddNewCouponForm = () => {
  const dispatch = useAppDispatch();
  const { coupons } = useAppSelector((store) => store);

  const formik = useFormik<CouponFormValues>({
    initialValues: {
      code: "",
      discountPercentTage: 0,
      validityStartDate: null,
      validityEndDate: null,
      minimumOrderValue: 0,
    },
    onSubmit: (values) => {
      const formatedValue = {
        ...values,
        validityStartDate: values.validityStartDate?.format("YYYY-MM-DD"),
        validityEndDate: values.validityEndDate?.format("YYYY-MM-DD"),
      };
      dispatch(createCoupon({ coupon: formatedValue, jwt: localStorage.getItem("jwt") || "" }));
    },
  });
  return (
    <div>
      <h1 className="text-2xl font-bold text-primary-color pb-5 text-center">
        {" "}
        Tạo Mới Mã Giảm Giá
      </h1>
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <Box component={"form"} onSubmit={formik.handleSubmit} sx={{ mt: 3 }}>
          <Grid container spacing={2}>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                name="code"
                label="Mã Giảm Giá"
                value={formik.values.code}
                onChange={formik.handleChange}
                error={formik.touched.code && Boolean(formik.errors.code)}
                helperText={formik.touched.code && formik.errors.code}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                name="discountPercentTage"
                label="Phần Trăm Giảm Giá"
                value={formik.values.discountPercentTage}
                onChange={formik.handleChange}
                type="number"
                error={
                  formik.touched.discountPercentTage &&
                  Boolean(formik.errors.discountPercentTage)
                }
                helperText={
                  formik.touched.discountPercentTage &&
                  formik.errors.discountPercentTage
                }
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <DatePicker
                name="validityStartDate"
                label="Ngày Bắt Đầu Hiệu Lực"
                sx={{ width: "100%" }}
                onChange={(newValue) => formik.setFieldValue("validityStartDate", newValue)}
                value={formik.values.validityStartDate}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <DatePicker
                name="validityEndDate"
                label="Ngày Hết Hiệu Lực"
                sx={{ width: "100%" }}
                onChange={(newValue) => formik.setFieldValue("validityEndDate", newValue)}
                value={formik.values.validityEndDate}
              />
            </Grid>

            <Grid size={{ xs: 12 }}>
              <TextField
                fullWidth
                name="minimumOrderValue"
                label="Giá Trị Đơn Hàng Tối Thiểu"
                value={formik.values.minimumOrderValue}
                onChange={formik.handleChange}
                type="number"
                error={
                  formik.touched.minimumOrderValue &&
                  Boolean(formik.errors.minimumOrderValue)
                }
                helperText={
                  formik.touched.minimumOrderValue &&
                  formik.errors.minimumOrderValue
                }
              />
            </Grid>

            <Grid size={{ xs: 12 }}>
              <Button variant="contained" fullWidth sx={{ py: ".8rem" }} type="submit">
                {coupons.loading ? "Đang tạo..." : "Tạo Mã Giảm Giá"}
              </Button>
            </Grid>
            {coupons.couponCreated && (
                <Grid size={{ xs: 12 }}>
                     <Alert severity="success">Tạo mã giảm giá thành công!</Alert>
                </Grid>
            )}
            {coupons.error && (
                <Grid size={{ xs: 12 }}>
                     <Alert severity="error">{coupons.error}</Alert>
                </Grid>
            )}
          </Grid>
        </Box>
      </LocalizationProvider>
    </div>
  );
};

export default AddNewCouponForm;
