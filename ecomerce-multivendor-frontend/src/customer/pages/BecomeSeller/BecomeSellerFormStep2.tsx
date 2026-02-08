import { Box, Button, Grid, TextField } from "@mui/material";
import { useFormik } from "formik";
import React from "react";
import * as Yup from "yup";
import { Add } from "@mui/icons-material";

const BecomeSellerFormStep2 = ({ formik }: any) => {
  return (
    <Box sx={{ max: "auto" }}>
      <p className="text-xl font-bold text-center pb-5">Địa chỉ nhận hàng</p>
      <>
        <Grid container spacing={3}>
          <Grid size={{ xs: 12 }}>
            <TextField
              fullWidth
              name="pickupAddress.name"
              label="Tên"
              value={formik.values.pickupAddress.name}
              onChange={formik.handleChange}
              error={formik.touched.pickupAddress?.name && Boolean(formik.errors.pickupAddress?.name)}
              helperText={formik.errors.pickupAddress?.name}
            />
          </Grid>

          <Grid size={{ xs: 6 }}>
            <TextField
              fullWidth
              name="pickupAddress.mobile"
              label="SĐT"
              value={formik.values.pickupAddress.mobile}
              onChange={formik.handleChange}
              error={formik.touched.pickupAddress?.mobile && Boolean(formik.errors.pickupAddress?.mobile)}
              helperText={formik.touched.pickupAddress?.mobile && formik.errors.pickupAddress?.mobile}
            />
          </Grid>

          <Grid size={{ xs: 6 }}>
            <TextField
              fullWidth
              name="pickupAddress.province"
              label="Tỉnh/Thành phố"
              value={formik.values.pickupAddress.province}
              onChange={formik.handleChange}
              error={formik.touched.pickupAddress?.province && Boolean(formik.errors.pickupAddress?.province)}
              helperText={formik.touched.pickupAddress?.province && formik.errors.pickupAddress?.province}
            />
          </Grid>

          <Grid size={{ xs: 6 }}>
            <TextField
              fullWidth
              name="pickupAddress.district"
              label="Quận/Huyện"
              value={formik.values.pickupAddress.district}
              onChange={formik.handleChange}
              error={formik.touched.pickupAddress?.district && Boolean(formik.errors.pickupAddress?.district)}
              helperText={formik.touched.pickupAddress?.district && formik.errors.pickupAddress?.district}
            />
          </Grid>

          <Grid size={{ xs: 6 }}>
            <TextField
              fullWidth
              name="pickupAddress.ward"
              label="Phường/Xã"
              value={formik.values.pickupAddress.ward}
              onChange={formik.handleChange}
              error={formik.touched.pickupAddress?.ward && Boolean(formik.errors.pickupAddress?.ward)}
              helperText={formik.touched.pickupAddress?.ward && formik.errors.pickupAddress?.ward}
            />
          </Grid>

          <Grid size={{ xs: 12 }}>
            <TextField
              fullWidth
              name="pickupAddress.streetAddress"
              label="Số nhà, tên đường, thôn, xóm..."
              value={formik.values.pickupAddress.streetAddress}
              onChange={formik.handleChange}
              error={
                formik.touched.pickupAddress?.streetAddress &&
                Boolean(formik.errors.pickupAddress?.streetAddress)
              }
              helperText={
                formik.touched.pickupAddress?.streetAddress && formik.errors.pickupAddress?.streetAddress
              }
            />
          </Grid>
        </Grid>
      </>
    </Box>
  );
};

export default BecomeSellerFormStep2;
