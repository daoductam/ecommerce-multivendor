import { Alert, Button, Step, StepLabel, Stepper } from "@mui/material";
import React, { use } from "react";
import BecomeSellerFormStep1 from "./BecomeSellerFormStep1";
import { useFormik } from "formik";
import BecomeSellerFormStep2 from "./BecomeSellerFormStep2";
import BecomeSellerFormStep3 from "./BecomeSellerFormStep3";
import BecomeSellerFormStep4 from "./BecomeSellerFormStep4";
import { useAppDispatch, useAppSelector } from "../../../State/Store";
import { createSeller } from "../../../State/seller/sellerAuthSlice";

const steps = [
  "Thông tin Thuế & SĐT",
  "Địa chỉ lấy hàng",
  "Thông tin ngân hàng",
  "Thông tin nhà cung cấp",
];

const SellerAccountForm = () => {
  const [activeStep, setActiveStep] = React.useState(0);
  const dispatch = useAppDispatch();
  const { sellerAuth } = useAppSelector(store => store);
  const formik = useFormik({
    initialValues: {
      mobile: "",
      otp: "",
      MST: "",
      //   pinCode: "",
      pickupAddress: {
        name: "",
        mobile: "",
        streetAddress: "",
        province: "",
        district: "",
        ward: "",
      },
      bankDetails: {
        accountHolderName: "",
        accountNumber: "",
        bankName: "",
        ifscCode: "",
      },
      sellerName: "",
      email: "",
      businessDetails: {
        businessName: "",
        businessEmail: "",
        businessMobile: "",
        logo: "",
        banner: "",
        businessAddress: "",
      },
      password: "",
    },
    // validationSchema: AddressFormSchema,
    onSubmit: (values) => {
      dispatch(createSeller(values));
    },
  });
  const handleStep = (value: number) => {
    (activeStep < steps.length - 1 || (activeStep > 0 && value == -1)) &&
      setActiveStep(activeStep + value);

    if (activeStep === steps.length - 1 && value === 1) {
        formik.handleSubmit();
    }
  };

  return (
    <div>
      <Stepper activeStep={activeStep} alternativeLabel>
        {steps.map((label, index) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>

      <section className="mt-20 space-y-10">
        <div>
          {activeStep === 0 ? (
            <BecomeSellerFormStep1 formik={formik} />
          ) : activeStep == 1 ? (
            <BecomeSellerFormStep2 formik={formik} />
          ) : activeStep == 2 ? (
            <BecomeSellerFormStep3 formik={formik} />
          ) : activeStep == 3 ? (
            <BecomeSellerFormStep4 formik={formik} />
          ) : (
            ""
          )}
        </div>

        <div className="flex items-center justify-between">
          <Button
            onClick={() => handleStep(-1)}
            variant="contained"
            disabled={activeStep == 0}
          >
            Quay lại
          </Button>

          <Button onClick={() => handleStep(1)} variant="contained" disabled={sellerAuth.loading}>
            {activeStep === steps.length - 1 ? "Tạo tài khoản" : "Tiếp tục"}
          </Button>
        </div>

        {sellerAuth.sellerCreated && (
            <Alert severity="success">Đăng ký thành công! Vui lòng kiểm tra email để xác thực tài khoản.</Alert>
        )}

        {sellerAuth.error && (
            <Alert severity="error">{sellerAuth.error}</Alert>
        )}
      </section>
    </div>
  );
};

export default SellerAccountForm;
