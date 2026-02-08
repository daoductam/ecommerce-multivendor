import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  FormControlLabel,
  Modal,
  Radio,
  RadioGroup,
  CircularProgress,
  Divider,
  Alert,
  IconButton,
} from "@mui/material";
import { Add, Close, CreditCard, LocalShipping, ArrowBack } from "@mui/icons-material";
import AddressCard from "./AddressCard";
import AddressForm from "./AddressForm";
import PricingCart from "../Cart/PricingCart";
import { useAppDispatch, useAppSelector } from "../../../State/Store";
import { createOrder } from "../../../State/customer/orderSlice";
import { fetchUserCart } from "../../../State/customer/cartSlice";
import { Address } from "../../../types/UserTypes";
import { useNavigate } from "react-router-dom";

const modalStyle = {
  position: "absolute" as const,
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: { xs: '90%', sm: 500 },
  maxHeight: '90vh',
  overflow: 'auto',
  bgcolor: "background.paper",
  borderRadius: 2,
  boxShadow: 24,
  p: 0,
};

// Payment methods - must match backend supported options
const paymentGatewayList = [
  {
    value: "VNPAY",
    label: "VNPAY",
    description: "Thanh toán qua VNPAY",
    icon: "💳",
    color: "#0066b3",
  },
  {
    value: "MOMO",
    label: "MoMo",
    description: "Thanh toán qua ví MoMo",
    icon: "📱",
    color: "#a50064",
  },
  {
    value: "COD",
    label: "COD",
    description: "Thanh toán khi nhận hàng",
    icon: "💵",
    color: "#4caf50",
  },
  {
    value: "VIETQR",
    label: "VietQR",
    description: "Quét mã QR chuyển khoản ngân hàng",
    icon: "🏦",
    color: "#1e88e5",
  },
];

const Checkout = () => {
  const [open, setOpen] = useState(false);
  const [paymentGateway, setPaymentGateway] = useState("VNPAY");
  const [selectedAddress, setSelectedAddress] = useState<Address | null>(null);
  const [newAddress, setNewAddress] = useState<Address | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { auth, cart } = useAppSelector((store) => store);

  // Fetch cart on mount
  useEffect(() => {
    const jwt = localStorage.getItem("jwt");
    if (jwt) {
      dispatch(fetchUserCart(jwt));
    }
  }, [dispatch]);

  // Auto-select first address if available
  useEffect(() => {
    if (auth.user?.addresses && auth.user.addresses.length > 0 && !selectedAddress && !newAddress) {
      setSelectedAddress(auth.user.addresses[0]);
    }
  }, [auth.user?.addresses, selectedAddress, newAddress]);

  // Redirect if cart is empty
  useEffect(() => {
    if (!cart.loading && cart.cart && cart.cart.cartItems?.length === 0) {
      navigate("/cart");
    }
  }, [cart.cart, cart.loading, navigate]);

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const handlePaymentChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setPaymentGateway(event.target.value);
    setError(null);
  };

  const handleAddressChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const addressId = Number(event.target.value);
    const address = auth.user?.addresses?.find((addr) => addr.id === addressId);
    if (address) {
      setSelectedAddress(address);
      setNewAddress(null); // Clear new address when selecting existing
      setError(null);
    }
  };

  const handleNewAddressSubmit = (address: Address) => {
    setNewAddress(address);
    setSelectedAddress(null); // Clear selected when using new address
    handleClose();
    setError(null);
  };

  const handleCreateOrder = async () => {
    setError(null);
    
    const addressToUse = newAddress || selectedAddress;
    
    if (!addressToUse) {
      setError("Vui lòng chọn hoặc nhập địa chỉ giao hàng");
      return;
    }

    if (!paymentGateway) {
      setError("Vui lòng chọn phương thức thanh toán");
      return;
    }

    const jwt = localStorage.getItem("jwt");
    if (!jwt) {
      setError("Phiên đăng nhập hết hạn. Vui lòng đăng nhập lại.");
      return;
    }

    setIsProcessing(true);
    
    try {
      await dispatch(
        createOrder({
          address: addressToUse,
          jwt,
          paymentGateway,
        })
      ).unwrap();
    } catch (err: any) {
      setError(err || "Có lỗi xảy ra khi đặt hàng. Vui lòng thử lại.");
    } finally {
      setIsProcessing(false);
    }
  };

  // Loading state
  if (cart.loading && !cart.cart) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="text-center">
          <CircularProgress size={48} />
          <p className="mt-4 text-gray-500">Đang tải thông tin thanh toán...</p>
        </div>
      </div>
    );
  }

  const hasAddresses = auth.user?.addresses && auth.user.addresses.length > 0;
  const activeAddress = newAddress || selectedAddress;

  return (
    <div className="min-h-screen bg-gray-50 pb-24 lg:pb-10">
      <div className="pt-6 px-4 sm:px-8 md:px-16 lg:px-32 xl:px-48">
        {/* Back Button */}
        <Button
          startIcon={<ArrowBack />}
          onClick={() => navigate("/cart")}
          sx={{ mb: 3, textTransform: 'none' }}
        >
          Quay lại giỏ hàng
        </Button>

        {/* Page Title */}
        <h1 className="text-2xl font-bold text-gray-800 mb-6">
          Thanh toán đơn hàng
        </h1>

        {/* Error Alert */}
        {error && (
          <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError(null)}>
            {error}
          </Alert>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Address & Payment */}
          <div className="lg:col-span-2 space-y-6">
            {/* Address Section */}
            <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
              <div className="px-5 py-4 bg-gray-50 border-b flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <LocalShipping className="text-primary-color" />
                  <h2 className="font-semibold text-gray-800">Địa chỉ giao hàng</h2>
                </div>
                <Button
                  size="small"
                  startIcon={<Add />}
                  onClick={handleOpen}
                  sx={{ textTransform: 'none' }}
                >
                  Thêm địa chỉ mới
                </Button>
              </div>

              <div className="p-5">
                {/* New Address Display */}
                {newAddress && (
                  <div className="mb-4">
                    <div className="p-4 border-2 border-primary-color bg-teal-50 rounded-lg">
                      <div className="flex justify-between items-start">
                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-xs bg-primary-color text-white px-2 py-0.5 rounded-full">
                              Địa chỉ mới
                            </span>
                          </div>
                          <p className="font-semibold">{newAddress.name}</p>
                          <p className="text-gray-600 text-sm">{newAddress.mobile}</p>
                          <p className="text-gray-600 text-sm mt-1">
                            {newAddress.streetAddress}, {newAddress.ward}, {newAddress.district}, {newAddress.province}
                          </p>
                        </div>
                        <Button
                          size="small"
                          color="error"
                          onClick={() => setNewAddress(null)}
                          sx={{ textTransform: 'none' }}
                        >
                          Xóa
                        </Button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Saved Addresses */}
                {hasAddresses ? (
                  <div className="space-y-3">
                    {!newAddress && <p className="text-sm text-gray-500 mb-2">Địa chỉ đã lưu:</p>}
                    {auth.user?.addresses?.map((item) => (
                      <AddressCard
                        key={item.id}
                        item={item}
                        selectedValue={newAddress ? 0 : (selectedAddress?.id || 0)}
                        handleChange={handleAddressChange}
                      />
                    ))}
                  </div>
                ) : !newAddress ? (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
                      <LocalShipping sx={{ fontSize: 32, color: '#9ca3af' }} />
                    </div>
                    <p className="text-gray-500 mb-4">
                      Bạn chưa có địa chỉ giao hàng nào
                    </p>
                    <Button
                      variant="outlined"
                      startIcon={<Add />}
                      onClick={handleOpen}
                      sx={{ textTransform: 'none' }}
                    >
                      Thêm địa chỉ đầu tiên
                    </Button>
                  </div>
                ) : null}
              </div>
            </div>

            {/* Payment Method Section */}
            <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
              <div className="px-5 py-4 bg-gray-50 border-b">
                <div className="flex items-center gap-2">
                  <CreditCard className="text-primary-color" />
                  <h2 className="font-semibold text-gray-800">Phương thức thanh toán</h2>
                </div>
              </div>

              <div className="p-5">
                <RadioGroup
                  value={paymentGateway}
                  onChange={handlePaymentChange}
                  className="space-y-3"
                >
                  {paymentGatewayList.map((item) => (
                    <div
                      key={item.value}
                      className={`border rounded-lg p-4 cursor-pointer transition-all ${
                        paymentGateway === item.value
                          ? 'border-primary-color bg-teal-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                      onClick={() => setPaymentGateway(item.value)}
                    >
                      <FormControlLabel
                        value={item.value}
                        control={<Radio />}
                        label={
                          <div className="flex items-center gap-3 ml-2">
                            <span className="text-2xl">{item.icon}</span>
                            <div>
                              <p className="font-medium text-gray-800">{item.label}</p>
                              <p className="text-sm text-gray-500">{item.description}</p>
                            </div>
                          </div>
                        }
                        className="m-0 w-full"
                      />
                    </div>
                  ))}
                </RadioGroup>
              </div>
            </div>

            {/* Order Summary (Mobile Only) */}
            <div className="lg:hidden">
              <CartSummary cart={cart.cart} />
            </div>
          </div>

          {/* Right Column - Order Summary */}
          <div className="hidden lg:block">
            <div className="sticky top-6">
              <CartSummary cart={cart.cart} />

              {/* Place Order Button */}
              <div className="bg-white rounded-lg shadow-sm border mt-4 p-4">
                <Button
                  onClick={handleCreateOrder}
                  fullWidth
                  variant="contained"
                  size="large"
                  disabled={isProcessing || !activeAddress}
                  sx={{
                    py: 1.5,
                    borderRadius: 2,
                    textTransform: 'none',
                    fontSize: '1rem',
                    fontWeight: 'bold',
                  }}
                >
                  {isProcessing ? (
                    <CircularProgress size={24} color="inherit" />
                  ) : (
                    "Đặt hàng"
                  )}
                </Button>

                <p className="text-xs text-gray-400 text-center mt-3">
                  🔒 Thanh toán an toàn và bảo mật
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Place Order Button */}
        <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t p-4 shadow-lg z-50">
          <Button
            onClick={handleCreateOrder}
            fullWidth
            variant="contained"
            size="large"
            disabled={isProcessing || !activeAddress}
            sx={{
              py: 1.5,
              borderRadius: 2,
              textTransform: 'none',
              fontSize: '1rem',
              fontWeight: 'bold',
            }}
          >
            {isProcessing ? (
              <CircularProgress size={24} color="inherit" />
            ) : (
              `Đặt hàng • ${cart.cart?.totalSellingPrice?.toLocaleString("vi-VN") || 0}đ`
            )}
          </Button>
        </div>
      </div>

      {/* Address Form Modal */}
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="address-modal-title"
      >
        <Box sx={modalStyle}>
          <div className="flex justify-between items-center px-6 py-4 border-b bg-gray-50">
            <h2 className="text-lg font-semibold text-gray-800">Thêm địa chỉ mới</h2>
            <IconButton onClick={handleClose} size="small">
              <Close />
            </IconButton>
          </div>
          <div className="p-6">
            <AddressForm 
              onSubmitAddress={handleNewAddressSubmit}
              onCancel={handleClose}
              isLoading={isProcessing}
            />
          </div>
        </Box>
      </Modal>
    </div>
  );
};

// Cart Summary Component
const CartSummary = ({ cart }: { cart: any }) => {
  return (
    <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
      <div className="px-5 py-4 bg-gray-50 border-b">
        <h2 className="font-semibold text-gray-800">Đơn hàng của bạn</h2>
        <p className="text-sm text-gray-500">{cart?.totalItem || 0} sản phẩm</p>
      </div>

      {/* Cart Items Preview */}
      <div className="max-h-[300px] overflow-auto">
        {cart?.cartItems?.map((item: any) => (
          <div key={item.id} className="flex gap-3 p-4 border-b last:border-b-0">
            <img
              src={item.product?.images?.[0] || "https://via.placeholder.com/60"}
              alt={item.product?.title}
              className="w-16 h-16 object-cover rounded"
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-800 line-clamp-2">
                {item.product?.title}
              </p>
              <p className="text-xs text-gray-500">
                SL: {item.quantity} {item.size && `• Size: ${item.size}`}
              </p>
              <p className="text-sm font-medium text-gray-900 mt-1">
                {(item.sellingPrice * item.quantity).toLocaleString("vi-VN")}đ
              </p>
            </div>
          </div>
        ))}
      </div>

      <Divider />
      
      <PricingCart cart={cart} />
    </div>
  );
};

export default Checkout;
