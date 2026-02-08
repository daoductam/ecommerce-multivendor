import { Box, Button, Grid, TextField, CircularProgress } from "@mui/material";
import { useFormik } from "formik";
import React from "react";
import * as Yup from "yup";
import { Address } from "../../../types/UserTypes";

const AddressFormSchema = Yup.object().shape({
  name: Yup.string()
    .required("Tên người nhận là bắt buộc")
    .min(2, "Tên phải có ít nhất 2 ký tự"),
  mobile: Yup.string()
    .required("Số điện thoại là bắt buộc")
    .matches(/^[0-9]{10,11}$/, "Số điện thoại không hợp lệ"),
  province: Yup.string().required("Tỉnh/Thành phố là bắt buộc"),
  district: Yup.string().required("Quận/Huyện là bắt buộc"),
  ward: Yup.string().required("Phường/Xã là bắt buộc"),
  streetAddress: Yup.string()
    .required("Địa chỉ chi tiết là bắt buộc")
    .min(5, "Địa chỉ phải có ít nhất 5 ký tự"),
});

interface AddressFormProps {
  onSubmitAddress: (address: Address) => void;
  onCancel?: () => void;
  isLoading?: boolean;
}

const AddressForm: React.FC<AddressFormProps> = ({ onSubmitAddress, onCancel, isLoading }) => {
  const formik = useFormik({
    initialValues: {
      name: "",
      mobile: "",
      province: "",
      district: "",
      ward: "",
      streetAddress: "",
    },
    validationSchema: AddressFormSchema,
    onSubmit: (values) => {
      onSubmitAddress(values as Address);
    },
  });

  return (
    <Box>
      <form onSubmit={formik.handleSubmit}>
        <Grid container spacing={2}>
          {/* Full Name */}
          <Grid size={{ xs: 12 }}>
            <TextField
              fullWidth
              name="name"
              label="Họ và tên người nhận"
              placeholder="Nguyễn Văn A"
              value={formik.values.name}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.name && Boolean(formik.errors.name)}
              helperText={formik.touched.name && formik.errors.name}
              disabled={isLoading}
            />
          </Grid>

          {/* Phone Number */}
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              fullWidth
              name="mobile"
              label="Số điện thoại"
              placeholder="0912345678"
              value={formik.values.mobile}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.mobile && Boolean(formik.errors.mobile)}
              helperText={formik.touched.mobile && formik.errors.mobile}
              disabled={isLoading}
            />
          </Grid>

          {/* Province/City */}
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              fullWidth
              name="province"
              label="Tỉnh/Thành phố"
              placeholder="Hà Nội"
              value={formik.values.province}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.province && Boolean(formik.errors.province)}
              helperText={formik.touched.province && formik.errors.province}
              disabled={isLoading}
            />
          </Grid>

          {/* District */}
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              fullWidth
              name="district"
              label="Quận/Huyện"
              placeholder="Cầu Giấy"
              value={formik.values.district}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.district && Boolean(formik.errors.district)}
              helperText={formik.touched.district && formik.errors.district}
              disabled={isLoading}
            />
          </Grid>

          {/* Ward */}
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              fullWidth
              name="ward"
              label="Phường/Xã"
              placeholder="Dịch Vọng"
              value={formik.values.ward}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.ward && Boolean(formik.errors.ward)}
              helperText={formik.touched.ward && formik.errors.ward}
              disabled={isLoading}
            />
          </Grid>

          {/* Street Address */}
          <Grid size={{ xs: 12 }}>
            <TextField
              fullWidth
              name="streetAddress"
              label="Địa chỉ chi tiết"
              placeholder="Số nhà, tên đường, thôn/xóm..."
              value={formik.values.streetAddress}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.streetAddress && Boolean(formik.errors.streetAddress)}
              helperText={formik.touched.streetAddress && formik.errors.streetAddress}
              disabled={isLoading}
              multiline
              rows={2}
            />
          </Grid>

          {/* Buttons */}
          <Grid size={{ xs: 12 }}>
            <div className="flex gap-3">
              {onCancel && (
                <Button
                  variant="outlined"
                  onClick={onCancel}
                  disabled={isLoading}
                  sx={{ 
                    flex: 1,
                    py: 1.5,
                    textTransform: 'none',
                  }}
                >
                  Hủy
                </Button>
              )}
              <Button
                fullWidth={!onCancel}
                type="submit"
                variant="contained"
                size="large"
                disabled={isLoading}
                sx={{ 
                  flex: onCancel ? 2 : undefined,
                  py: 1.5,
                  textTransform: 'none',
                  fontWeight: 'bold',
                }}
              >
                {isLoading ? (
                  <CircularProgress size={24} color="inherit" />
                ) : (
                  "Sử dụng địa chỉ này"
                )}
              </Button>
            </div>
          </Grid>
        </Grid>
      </form>
    </Box>
  );
};

export default AddressForm;
