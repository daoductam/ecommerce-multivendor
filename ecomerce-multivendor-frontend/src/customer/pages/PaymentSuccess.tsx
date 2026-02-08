import { Button, CircularProgress } from "@mui/material";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../State/Store";
import { useEffect, useState } from "react";
import { paymentSuccess } from "../../State/customer/orderSlice";
import { CheckCircle, LocalShipping } from "@mui/icons-material";

const PaymentSuccess = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const location = useLocation();
  const { orderId } = useParams();
  const [loading, setLoading] = useState(true);
  const [isCOD, setIsCOD] = useState(false);

  const getQueryParams = (key: string) => {
    const query = new URLSearchParams(location.search);
    return query.get(key);
  };

  useEffect(() => {
    const paymentId = getQueryParams("vnp_TransactionNo");
    const paymentLinkId = getQueryParams("vnp_TxnRef");

    // Check if this is a COD order (no payment query params)
    if (!paymentId && !paymentLinkId) {
      // COD order - no payment verification needed
      setIsCOD(true);
      setLoading(false);
    } else {
      // Online payment - verify payment
      dispatch(
        paymentSuccess({
          jwt: localStorage.getItem("jwt") || "",
          paymentId: paymentId || "",
          paymentLinkId: paymentLinkId || "",
        })
      ).finally(() => {
        setLoading(false);
      });
    }
  }, [orderId, location.search, dispatch]);

  if (loading) {
    return (
      <div className="min-h-[90vh] flex justify-center items-center">
        <div className="text-center">
          <CircularProgress size={48} />
          <p className="mt-4 text-gray-500">Đang xác nhận thanh toán...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[90vh] flex justify-center items-center p-4">
      <div className="bg-white border rounded-xl shadow-lg p-8 w-full max-w-md text-center">
        {/* Success Icon */}
        <div className="w-20 h-20 mx-auto mb-6 bg-green-100 rounded-full flex items-center justify-center">
          <CheckCircle sx={{ fontSize: 48, color: '#22c55e' }} />
        </div>

        {/* Title */}
        <h1 className="text-2xl font-bold text-gray-800 mb-2">
          Đặt hàng thành công!
        </h1>

        {/* Message */}
        <p className="text-gray-600 mb-6">
          {isCOD ? (
            <>
              Đơn hàng <span className="font-semibold text-primary-color">#{orderId}</span> của bạn 
              đã được xác nhận. Vui lòng thanh toán khi nhận hàng.
            </>
          ) : (
            <>
              Thanh toán cho đơn hàng <span className="font-semibold text-primary-color">#{orderId}</span> đã hoàn tất.
              Chúng tôi sẽ gửi hàng sớm nhất có thể.
            </>
          )}
        </p>

        {/* COD Notice */}
        {isCOD && (
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6 flex items-start gap-3 text-left">
            <LocalShipping sx={{ color: '#f59e0b', mt: 0.5 }} />
            <div>
              <p className="font-medium text-amber-800">Thanh toán khi nhận hàng</p>
              <p className="text-sm text-amber-700">
                Vui lòng chuẩn bị số tiền đúng để thanh toán cho nhân viên giao hàng.
              </p>
            </div>
          </div>
        )}

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          <Button
            variant="outlined"
            fullWidth
            onClick={() => navigate("/account/orders")}
            sx={{ textTransform: 'none', py: 1.5 }}
          >
            Xem đơn hàng
          </Button>
          <Button
            variant="contained"
            fullWidth
            onClick={() => navigate("/")}
            sx={{ textTransform: 'none', py: 1.5 }}
          >
            Tiếp tục mua sắm
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PaymentSuccess;
