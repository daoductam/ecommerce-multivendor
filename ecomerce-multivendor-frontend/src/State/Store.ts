// import { combineReducers, configureStore } from "@reduxjs/toolkit";
// import { TypedUseSelectorHook, useDispatch, useSelector } from "react-redux";
// import { thunk } from "redux-thunk";

// const rootReducer = combineReducers({});
// const store = configureStore({
//   reducer: rootReducer,
//   middleware: (getDefaultMiddleWare) => getDefaultMiddleWare().concat(thunk),
// });
// export type AppDispatch = typeof store.dispatch;
// export type RootState = ReturnType<typeof rootReducer>;

// export const useAppDispatch = () => useDispatch<AppDispatch>();
// export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

// export default store;

import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { TypedUseSelectorHook, useDispatch, useSelector } from "react-redux";
import { sellerLogin } from "./seller/sellerAuthSlice";
// 1. Đã xóa dòng import thunk vì không cần thiết
import sellerSlice from "./seller/sellerSlice";
import sellerProductSlice from "./seller/sellerProductSlice";
import productSlice from "./customer/ProductSlice";
import authSlice from "./AuthSlice";
import cartSlice from "./customer/cartSlice";
import orderSlice from "./customer/orderSlice";
import wishlistSlice from "./customer/wishlistSlice";
import sellerOrderSlice from "./seller/sellerOrderSlice";
import transactionSlice from "./seller/transactionSlice";
import adminSlice from "./admin/adminSlice";
import customerSlice from "./customer/customerSlice";
import dealSlice from "./admin/DealSlice";
import couponSlice from "./admin/AdminCouponSlice";
import snackbarSlice from "./SnackbarSlice";
import sellerAuthSlice from "./seller/sellerAuthSlice";
import reviewSlice from "./customer/reviewSlice";
const rootReducer = combineReducers({
  seller: sellerSlice,
  sellerProduct: sellerProductSlice,
  product: productSlice,
  auth: authSlice,
  cart: cartSlice,
  order: orderSlice,
  wishlist: wishlistSlice,
  customer: customerSlice,

  //sellser store
  sellerOrder: sellerOrderSlice,
  transactions: transactionSlice,

  // admin store can be added here
  admin: adminSlice,
  deal: dealSlice,
  coupons: couponSlice,
  snackbar: snackbarSlice,
  sellerAuth: sellerAuthSlice,
  review: reviewSlice,
});

const store = configureStore({
  reducer: rootReducer,
  // 2. Đã xóa dòng middleware cấu hình tay.
  // Redux Toolkit sẽ tự động thêm thunk cho bạn.
});

export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof rootReducer>;

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

export default store;
