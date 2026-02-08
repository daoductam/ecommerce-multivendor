import React, { useState, useEffect } from "react";
import LoginForm from "./LoginForm";
import RegisterForm from "./RegisterForm";
import { Button } from "@mui/material";
import { useAppDispatch } from "../../../State/Store";
import { resetAuthState } from "../../../State/AuthSlice";

const Auth = () => {
    const dispatch = useAppDispatch();
  const [isLogin, setIsLogin] = useState(false);

  useEffect(() => {
    dispatch(resetAuthState());
  }, [isLogin]);

  return (
    <div className="flex justify-center h-[90vh] items-center">
      <div className="max-w-md h-[85vh] rounded-md shadow-lg">
        <img className="w-full rounded-t-md" src="/login.png" alt="" />
        <div className="mt-8 px-10">
          {isLogin ? <LoginForm /> : <RegisterForm />}
          <div className="flex items-center gap-1 justify-center mt-5">
            <p>{isLogin && "Chưa "}có Tài Khoản</p>
            <Button size="small" onClick={() => setIsLogin(!isLogin)}>
              {isLogin ? "Tạo Tài Khoản" : "Đăng Nhập"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;
