import { Button, TextField } from "@mui/material";
import { useFormik } from "formik";
import React from "react";
import { RootState, useAppDispatch, useAppSelector } from "../../../State/Store";
import { sendLoginSignupOtp, signin } from "../../../State/AuthSlice";
import { sellerLogin } from "../../../State/seller/sellerAuthSlice";

import { useNavigate } from "react-router-dom";

const SellerLoginForm = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { auth } = useAppSelector((store: RootState) => store);
  const formik = useFormik({
    initialValues: {
      email: "",
      otp: "",
    },
    onSubmit: (values) => {
      console.log(values);
      // values.otp=Number(values.otp)
      dispatch(
        sellerLogin({
          loginRequest: { email: values.email, otp: values.otp },
          navigate,
        }),
      );
    },
  });
  const handleSendOtp = () => {
    dispatch(
      sendLoginSignupOtp({
        email: formik.values.email,
        isLogin: true,
        role: "ROLE_SELLER",
      }),
    );
  };

  const handleLogin = () => {
    // dispatch(signin({email:}))
  };
  return (
    <div>
      <h1 className="text-center font-bold text-xl text-primary-color pb-5">
        Đăng nhập Với Tư Cách người bán
      </h1>
      <div className="space-y-5">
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

        {auth.optSent && (
          <div className="space-y-2">
            <p className="font-medium text-sm opacity-60">
              Nhập OTP đã gửi tới email của bạn
            </p>
            <TextField
              fullWidth
              name="otp"
              label="Otp"
              value={formik.values.otp}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.otp && Boolean(formik.errors.otp)}
              helperText={formik.touched.otp && formik.errors.otp}
            />
          </div>
        )}

        {!auth.optSent ? (
          <Button
            onClick={handleSendOtp}
            fullWidth
            variant="contained"
            sx={{ py: "11px" }}
          >
            Gửi OTP
          </Button>
        ) : (
          <Button
            onClick={() => formik.handleSubmit()}
            fullWidth
            variant="contained"
            sx={{ py: "11px" }}
          >
            Đăng Nhập
          </Button>
        )}
      </div>
    </div>
  );
};

export default SellerLoginForm;
