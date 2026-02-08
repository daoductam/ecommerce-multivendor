import { Button, Card, Divider } from "@mui/material";
import React from "react";
import TransactionTable from "./Transaction";

const Payment = () => {
  return (
    <div className="space-y-5">
      <Card className="rounded-md space-y-4 p-5">
        <h1 className="text-gray-600 font-medium">Tổng Thu Nhập</h1>
        <h1 className="font-bold text-xl pb-1">9.876.000đ</h1>
        <Divider />
        <p className="text-gray-600 font-medium pt-1">
          Kỳ Thanh Toán Cuối : <strong>0đ</strong>
        </p>
      </Card>
      <div className="pt-20 space-y-3">
        <Button variant="contained">Giao Dịch</Button>
        <TransactionTable />
      </div>
    </div>
  );
};

export default Payment;
