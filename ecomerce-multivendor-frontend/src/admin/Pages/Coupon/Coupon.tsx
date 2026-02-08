import { Delete } from "@mui/icons-material";
import {
  Button,
  FormControl,
  IconButton,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  styled,
  Table,
  TableBody,
  TableCell,
  tableCellClasses,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../../State/Store";
import { deleteCoupon, fetchCoupons } from "../../../State/admin/AdminCouponSlice";

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: theme.palette.common.black,
    color: theme.palette.common.white,
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 14,
  },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  "&:nth-of-type(odd)": {
    backgroundColor: theme.palette.action.hover,
  },
  // hide last border
  "&:last-child td, &:last-child th": {
    border: 0,
  },
}));

const Coupon = () => {
  const dispatch = useAppDispatch();
  const { coupons } = useAppSelector((store) => store.coupons);

  useEffect(() => {
    dispatch(fetchCoupons(localStorage.getItem("jwt") || ""));
  }, []);

  const handleDeleteCoupon = (id: number) => {
    dispatch(deleteCoupon({ id, jwt: localStorage.getItem("jwt") || "" }));
  };

  return (
    <>
      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 700 }} aria-label="customized table">
          <TableHead>
            <TableRow>
              <StyledTableCell>Mã Giảm Giá</StyledTableCell>
              <StyledTableCell>Ngày Bắt Đầu</StyledTableCell>
              <StyledTableCell>Ngày Kết Thúc</StyledTableCell>
              <StyledTableCell align="right">
                Giá Trị Đơn Hàng Tối Thiểu
              </StyledTableCell>
              <StyledTableCell align="right">Giảm Giá (%)</StyledTableCell>
              <StyledTableCell align="right">Xóa</StyledTableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {coupons?.map((item) => (
              <StyledTableRow key={item.id}>
                <StyledTableCell component="th" scope="row">
                  {item.code}
                </StyledTableCell>
                <StyledTableCell>{item.validityStartDate}</StyledTableCell>
                <StyledTableCell>{item.validityEndDate}</StyledTableCell>
                <StyledTableCell align="right">
                  {item.minimumOrderValue}
                </StyledTableCell>
                <StyledTableCell align="right">
                  {item.discountPercentTage}
                </StyledTableCell>
                <StyledTableCell align="right">
                  <IconButton onClick={() => handleDeleteCoupon(item.id || 0)} color="error">
                    <Delete />
                  </IconButton>
                </StyledTableCell>
              </StyledTableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </>
  );
};

export default Coupon;
