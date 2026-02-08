import { styled } from "@mui/material/styles";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell, { tableCellClasses } from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { useAppDispatch, useAppSelector } from "../../../State/Store";
import { useEffect } from "react";
import { deleteProduct, fetchSellerProducts, updateProductStock } from "../../../State/seller/sellerProductSlice";
import { Product } from "../../../types/ProductTypes";
import { Button, IconButton } from "@mui/material";
import { Edit } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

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

export default function ProductTable() {
  const dispatch = useAppDispatch();
  const { sellerProduct } = useAppSelector((store) => store);
  const navigate = useNavigate();

  useEffect(() => {
    dispatch(fetchSellerProducts(localStorage.getItem("jwt") || ""));
  }, []);

  const handleDeleteProduct = (productId: number) => {
      dispatch(deleteProduct({productId, jwt: localStorage.getItem("jwt") || ""}));
  }

  const handleUpdateStock = (productId: number) => {
      dispatch(updateProductStock({productId, jwt: localStorage.getItem("jwt") || ""}));
  }

  return (
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 700 }} aria-label="customized table">
        <TableHead>
          <TableRow>
            <StyledTableCell>Ảnh</StyledTableCell>
            <StyledTableCell align="right">Tiêu Đề</StyledTableCell>
            <StyledTableCell align="right">MRP</StyledTableCell>
            <StyledTableCell align="right">Giá Bán</StyledTableCell>
            <StyledTableCell align="right">Màu</StyledTableCell>
            <StyledTableCell align="right">Cập Nhật Hàng Tồn</StyledTableCell>
            <StyledTableCell align="right">Cập Nhật</StyledTableCell>
            <StyledTableCell align="right">Xóa</StyledTableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {(sellerProduct?.products || []).map((item: Product) => (
            <StyledTableRow key={item.id}>
              <StyledTableCell component="th" scope="row">
                <div className="flex gap-1 flex-wrap">
                  {item.images.map((image) => (
                    <img className="w-20 rounded-md" alt="" src={image} />
                  ))}
                </div>
              </StyledTableCell>
              <StyledTableCell align="right">{item.title}</StyledTableCell>
              <StyledTableCell align="right">{item.mrpPrice}</StyledTableCell>
              <StyledTableCell align="right">
                {item.sellingPrice}
              </StyledTableCell>
              <StyledTableCell align="right">{item.color}</StyledTableCell>
              <StyledTableCell align="right">
                <Button 
                    onClick={() => handleUpdateStock(item.id || 0)}
                    size="small" 
                    color={item.inStock ? "primary" : "error"}
                >
                    {item.inStock ? "Còn Hàng" : "Hết Hàng"}
                </Button>
              </StyledTableCell>
              <StyledTableCell align="right">
                <IconButton 
                    onClick={() => navigate(`/seller/update-product/${item.id}`)}
                    color="primary" 
                    size="small"
                >
                    <Edit />
                </IconButton>
              </StyledTableCell>
              <StyledTableCell align="right">
                <Button 
                    onClick={() => handleDeleteProduct(item.id || 0)}
                    variant="text" 
                    color="error" 
                    size="small"
                >
                    Xóa
                </Button>
              </StyledTableCell>
            </StyledTableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
