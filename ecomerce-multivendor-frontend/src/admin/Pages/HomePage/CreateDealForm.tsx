import {
  Alert,
  Box,
  Button,
  FormControl,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import { useFormik } from "formik";
import React from "react";
import { useAppDispatch, useAppSelector } from "../../../State/Store";
import { createDeal } from "../../../State/admin/DealSlice";

const CreateDealForm = () => {
  const { admin, deal } = useAppSelector((store) => store);
  const dispatch = useAppDispatch();
  const formik = useFormik({
    initialValues: {
      discount: 0,
      category: "",
    },
    onSubmit: (values) => {
      console.log("submit ", values);
      const reqData = {
        discount: values.discount,
        category: {
          id: values.category,
        },
      };
      dispatch(createDeal(reqData));
    },
  });
  return (
    <Box
      component={"form"}
      onSubmit={formik.handleSubmit}
      className="space-y-6 w-full max-w-xl"
    >
      <Typography variant="h4" className="text-center">
        Tạo Khuyến Mại
      </Typography>

      <Grid container spacing={3}>
        <Grid size={{ xs: 12 }}>
          <TextField
            fullWidth
            name="discount"
            label="Giảm Giá (%)"
            type="number"
            value={formik.values.discount}
            onChange={formik.handleChange}
            error={formik.touched.discount && Boolean(formik.errors.discount)}
            helperText={formik.touched.discount && formik.errors.discount}
          />
        </Grid>

        <Grid size={{ xs: 12 }}>
          <FormControl fullWidth>
            <InputLabel id="demo-simple-select-label">Danh Mục</InputLabel>
            <Select
              labelId="demo-simple-select-label"
              id="demo-simple-select"
              name="category"
              value={formik.values.category}
              label="Danh Mục"
              onChange={formik.handleChange}
            >
              {admin.categories?.filter(item => item.section === "DEALS").map((item) => (
                <MenuItem key={item.id} value={item.id}>{item.name}</MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>

        <Grid size={{ xs: 12 }}>
          <Button 
            fullWidth 
            sx={{ py: ".9rem" }} 
            type="submit" 
            variant="contained"
            disabled={deal.loading}
          >
            {deal.loading ? "Đang xử lý..." : "Tạo Khuyến Mại"}
          </Button>
        </Grid>

        {deal.dealCreated && (
            <Grid size={{ xs: 12 }}>
                <Alert severity="success">Khuyến mại đã được tạo thành công!</Alert>
            </Grid>
        )}

        {deal.error && (
            <Grid size={{ xs: 12 }}>
                <Alert severity="error">{deal.error}</Alert>
            </Grid>
        )}
      </Grid>
    </Box>
  );
};

export default CreateDealForm;
