import {
  Button,
  FormControl,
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
import { fetchAllSellers, updateSellerAccountStatus } from "../../../State/seller/sellerSlice";

const accountStatu = [
  {
    status: "PENDING_VERIFICATION",
    title: "Chờ xác minh",
    description: "Tài khoản đang chờ xác minh.",
  },
  {
    status: "ACTIVE",
    title: "Hoạt động",
    description: "Tài khoản đang hoạt động bình thường.",
  },
  {
    status: "SUSPENDED",
    title: "Tạm ngưng",
    description: "Tài khoản đang bị tạm ngưng hoạt động.",
  },
  {
    status: "DEACTIVATED",
    title: "Vô hiệu hóa",
    description: "Tài khoản đã bị vô hiệu hóa.",
  },
  {
    status: "BANNED",
    title: "Bị cấm",
    description: "Tài khoản bị cấm vĩnh viễn do vi phạm.",
  },
  {
    status: "CLOSED",
    title: "Đã đóng",
    description: "Tài khoản đã được đóng vĩnh viễn.",
  },
];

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

function createData(
  name: string,
  calories: number,
  fat: number,
  carbs: number,
  protein: number
) {
  return { name, calories, fat, carbs, protein };
}

const rows = [
  createData("Frozen yoghurt", 159, 6.0, 24, 4.0),
  createData("Ice cream sandwich", 237, 9.0, 37, 4.3),
  createData("Eclair", 262, 16.0, 24, 6.0),
  createData("Cupcake", 305, 3.7, 67, 4.3),
  createData("Gingerbread", 356, 16.0, 49, 3.9),
];

const SellerTable = () => {
  const [status, setStatus] = useState("ACTIVE");
  const dispatch = useAppDispatch();
  const { seller } = useAppSelector((store) => store);

  useEffect(() => {
      dispatch(fetchAllSellers(status));
  }, [status]);

  const handleChange = (event: any) => {
    setStatus(event.target.value);
  };

  const handleUpdateSellerStatus = (id: number, newStatus: string) => {
      dispatch(updateSellerAccountStatus({id, status: newStatus}));
  }

  return (
    <>
      <div className="pb-5 w-60">
        <FormControl fullWidth>
          <InputLabel id="demo-simple-select-label">
            Trạng Thái Tài Khoản
          </InputLabel>
          <Select
            labelId="demo-simple-select-label"
            id="demo-simple-select"
            value={status}
            label="Trạng Thái Tài Khoản"
            onChange={handleChange}
          >
            {accountStatu.map((item) => (
              <MenuItem value={item.status}>{item.title}</MenuItem>
            ))}
          </Select>
        </FormControl>
      </div>

      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 700 }} aria-label="customized table">
          <TableHead>
            <TableRow>
              <StyledTableCell>Tên người bán</StyledTableCell>
              <StyledTableCell>Email</StyledTableCell>
              <StyledTableCell align="right">SĐT</StyledTableCell>
              <StyledTableCell align="right">CCCD / Mã Số Thuế</StyledTableCell>
              <StyledTableCell align="right">Doanh Nghiệp</StyledTableCell>
              <StyledTableCell align="right">
                Trạng Thái
              </StyledTableCell>
              <StyledTableCell align="right">
                Thay Đổi Trạng Thái
              </StyledTableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {seller.sellers.map((item: any) => (
              <StyledTableRow key={item.id}>
                <StyledTableCell component="th" scope="row">
                  {item.sellerName}
                </StyledTableCell>
                <StyledTableCell>{item.email}</StyledTableCell>
                <StyledTableCell align="right">{item.mobile}</StyledTableCell>
                <StyledTableCell align="right">{item.CCCD}</StyledTableCell>
                <StyledTableCell align="right">{item.businessDetails?.businessName}</StyledTableCell>
                <StyledTableCell align="right">{item.accountStatus}</StyledTableCell>
                <StyledTableCell align="right">
                  <FormControl size="small" sx={{width: 150}}>
                      <Select
                          value={item.accountStatus}
                          onChange={(e) => handleUpdateSellerStatus(item.id, e.target.value)}
                      >
                          {accountStatu.map((status) => (
                              <MenuItem value={status.status}>{status.title}</MenuItem>
                          ))}
                      </Select>
                  </FormControl>
                </StyledTableCell>
              </StyledTableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </>
  );
};

export default SellerTable;
