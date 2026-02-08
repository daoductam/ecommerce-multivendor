import { styled } from "@mui/material/styles";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell, { tableCellClasses } from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { useAppDispatch, useAppSelector } from "../../../State/Store";
import React, { useEffect } from "react";
import {
  fetchSellerOrders,
  updateOrderStatus,
} from "../../../State/seller/sellerOrderSlice";
import { Button, Menu, MenuItem } from "@mui/material";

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

const orderStatus = [
  { color: "#FFA500", label: "CHỜ XỬ LÝ", value: "PENDING" },
  { color: "#F5BCBA", label: "ĐÃ ĐẶT HÀNG", value: "PLACED" },
  { color: "#F5BCBA", label: "ĐÃ XÁC NHẬN", value: "CONFIRMED" },
  { color: "#1E90FF", label: "ĐANG GIAO HÀNG", value: "SHIPPED" },
  { color: "#32CD32", label: "ĐÃ GIAO HÀNG", value: "DELIVERED" },
  { color: "#FF0000", label: "ĐÃ HỦY", value: "CANCELLED" },
];
const orderStatusColor = {
  PENDING: { color: "#FFA500", label: "CHỜ XỬ LÝ" },
  CONFIRMED: { color: "#F5BCBA", label: "ĐÃ XÁC NHẬN" },
  PLACED: { color: "#F5BCBA", label: "ĐÃ ĐẶT HÀNG" },
  SHIPPED: { color: "#1E90FF", label: "ĐANG GIAO HÀNG" },
  DELIVERED: { color: "#32CD32", label: "ĐÃ GIAO HÀNG" },
  CANCELLED: { color: "#FF0000", label: "ĐÃ HỦY" },
};

function createData(
  name: string,
  calories: number,
  fat: number,
  carbs: number,
  protein: number,
) {
  return { name, calories, fat, carbs, protein };
}

export default function OrderTable() {
  const dispatch = useAppDispatch();
  const { sellerOrder } = useAppSelector((store) => store);

  useEffect(() => {
    dispatch(fetchSellerOrders(localStorage.getItem("jwt") || ""));
  }, []);

  const [anchorEl, setAnchorEl] = React.useState<null | any>({});
  const open = Boolean(anchorEl);

  const handleClick = (event: any, orderId: number) => {
    setAnchorEl((prev: any) => ({ ...prev, [orderId]: event.currentTarget }));
  };

  const handleClose = (orderId: number) => () => {
    setAnchorEl((prev: any) => ({ ...prev, [orderId]: null }));
  };

  const handleUpdateOrderStatus = (orderId: number, orderStatus: string) => () => {
    dispatch(
      updateOrderStatus({
        jwt: localStorage.getItem("jwt") || "",
        orderId,
        orderStatus,
      }),
    );
  };
  return (
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 700 }} aria-label="customized table">
        <TableHead>
          <TableRow>
            <StyledTableCell>ID Đơn Hàng</StyledTableCell>
            <StyledTableCell>Sản Phẩm</StyledTableCell>
            <StyledTableCell align="right">Địa Chỉ Giao Hàng</StyledTableCell>
            <StyledTableCell align="right">Trạng Thái Đơn Hàng</StyledTableCell>
            <StyledTableCell align="right">Cập nhật</StyledTableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {sellerOrder.orders.map((item) => (
            <StyledTableRow key={item.id}>
              <StyledTableCell component="th" scope="row">
                {item.id}
              </StyledTableCell>
              <StyledTableCell>
                <div className="flex gap-1 flex-wrap">
                  {item.orderItems.map((orderItem) => (
                    <div className="flex gap-5">
                      <img
                        className="w-20 rounded-md"
                        src={orderItem.product.images[0]}
                        alt=""
                      />
                      <div className="flex flex-col justify-between py-2">
                        <h1>Tiêu Đề: {orderItem.product.title}</h1>
                        <h1>Giá Bán: {orderItem.product.sellingPrice}</h1>
                        <h1>Màu Sắc: {orderItem.product.color}</h1>
                      </div>
                    </div>
                  ))}
                </div>
              </StyledTableCell>
              <StyledTableCell align="right">
                <div className="flex flex-col gap-y-2">
                  <h1>{item.shippingAddress.name}</h1>
                  <h1>
                    {item.shippingAddress.streetAddress},{" "}
                    {item.shippingAddress.province}
                  </h1>
                  <h1>
                    {item.shippingAddress.district} -{" "}
                    {item.shippingAddress.ward}
                  </h1>
                  <h1>
                    <strong>SĐT:</strong> {item.shippingAddress.mobile}
                  </h1>
                </div>
              </StyledTableCell>
              <StyledTableCell align="right">
                <span className="px-5 py-2 border rounded-md border-primary-color">
                  {item.orderStatus}
                </span>
              </StyledTableCell>
              <StyledTableCell align="right">
                <Button
                  size="small"
                  color="primary"
                  onClick={(e) => handleClick(e, item.id)}
                >
                  Cập Nhật Trạng Thái
                </Button>
                <Menu
                  id={`status-menu ${item.id}`}
                  anchorEl={anchorEl[item.id]}
                  open={Boolean(anchorEl[item.id])}
                  onClose={handleClose(item.id)}
                  MenuListProps={{
                    "aria-labelledby": `status-menu ${item.id}`,
                  }}
                >
                  {orderStatus.map((status) => (
                    <MenuItem
                      key={status.label}
                      onClick={() => handleUpdateOrderStatus(item.id, status.value)()}
                    >
                      {status.label}
                    </MenuItem>
                  ))}
                </Menu>
              </StyledTableCell>
            </StyledTableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
