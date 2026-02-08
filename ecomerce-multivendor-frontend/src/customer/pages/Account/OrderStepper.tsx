import { Box } from "@mui/material";
import React, { useEffect, useState } from "react";
import FiberManualRecordIcon from "@mui/icons-material/FiberManualRecord";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { OrderStatus } from "../../../types/OrderTypes";

interface Step {
  name: string;
  description: string;
  value: string;
}

const steps: Step[] = [
  { 
    name: "Đơn hàng đã đặt", 
    description: "Đơn hàng đang chờ xác nhận",
    value: "PENDING" 
  },
  {
    name: "Đã xác nhận",
    description: "Đơn hàng đã được xác nhận và đang đóng gói",
    value: "CONFIRMED",
  },
  {
    name: "Đang giao hàng",
    description: "Đơn hàng đã được giao cho đơn vị vận chuyển",
    value: "SHIPPED",
  },
  {
    name: "Đã giao hàng",
    description: "Đơn hàng đã được giao thành công",
    value: "DELIVERED",
  },
];

const canceledSteps: Step[] = [
  { 
    name: "Đơn hàng đã đặt", 
    description: "Đơn hàng đã được tạo",
    value: "PENDING" 
  },
  {
    name: "Đã hủy",
    description: "Đơn hàng đã bị hủy",
    value: "CANCELLED",
  },
];

interface OrderStepperProps {
  orderStatus: string;
  orderDate?: string;
  deliveryDate?: string;
}

const OrderStepper: React.FC<OrderStepperProps> = ({ orderStatus }) => {
  const [statusSteps, setStatusSteps] = useState<Step[]>(steps);

  // Get the current step index
  const getCurrentStepIndex = () => {
    const index = statusSteps.findIndex((s) => s.value === orderStatus);
    return index >= 0 ? index + 1 : 0;
  };

  const currentStep = getCurrentStepIndex();

  useEffect(() => {
    if (orderStatus === OrderStatus.CANCELLED) {
      setStatusSteps(canceledSteps);
    } else {
      setStatusSteps(steps);
    }
  }, [orderStatus]);

  return (
    <Box className="my-4">
      {statusSteps.map((step, index) => {
        const isCompleted = index < currentStep;
        const isCurrent = step.value === orderStatus;
        const isCancelled = orderStatus === OrderStatus.CANCELLED && step.value === OrderStatus.CANCELLED;

        return (
          <div key={index} className="flex">
            {/* Column 1: Icon & Connector Line */}
            <div className="flex flex-col items-center">
              {/* Step Circle */}
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center z-10 transition-all ${
                  isCompleted || isCurrent
                    ? isCancelled
                      ? "bg-red-500 text-white"
                      : "bg-primary-color text-white"
                    : "bg-gray-200 text-gray-400"
                }`}
              >
                {isCurrent ? (
                  <CheckCircleIcon sx={{ fontSize: 20 }} />
                ) : isCompleted ? (
                  <CheckCircleIcon sx={{ fontSize: 20 }} />
                ) : (
                  <FiberManualRecordIcon sx={{ fontSize: 12 }} />
                )}
              </div>

              {/* Connector Line */}
              {index < statusSteps.length - 1 && (
                <div
                  className={`w-0.5 h-16 transition-all ${
                    isCompleted
                      ? "bg-primary-color"
                      : "bg-gray-200"
                  }`}
                />
              )}
            </div>

            {/* Column 2: Step Name & Description */}
            <div className="ml-4 flex-1 pb-4">
              <div
                className={`rounded-lg transition-all ${
                  isCurrent
                    ? isCancelled
                      ? "bg-red-500 text-white p-3 -mt-1"
                      : "bg-primary-color text-white p-3 -mt-1"
                    : ""
                }`}
              >
                <p
                  className={`font-medium ${
                    isCurrent ? "text-white" : isCompleted ? "text-gray-800" : "text-gray-400"
                  }`}
                >
                  {step.name}
                </p>
                <p
                  className={`text-sm mt-0.5 ${
                    isCurrent ? "text-white/80" : "text-gray-500"
                  }`}
                >
                  {step.description}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </Box>
  );
};

export default OrderStepper;
