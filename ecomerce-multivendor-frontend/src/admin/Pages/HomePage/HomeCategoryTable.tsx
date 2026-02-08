import { useEffect, useState } from "react";
import {
  Box,
  Button,
  IconButton,
  Modal,
  Paper,
  styled,
  Table,
  TableBody,
  TableCell,
  tableCellClasses,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import { Add, Edit } from "@mui/icons-material";
import { HomeCategory } from "../../../types/HomeCategoryTypes";
import { useAppDispatch } from "../../../State/Store";
import { createHomeCategory, updateHomeCategory } from "../../../State/admin/adminSlice";
import { useFormik } from "formik";

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: (theme as any).palette.common.black,
    color: (theme as any).palette.common.white,
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 14,
  },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  "&:nth-of-type(odd)": {
    backgroundColor: (theme as any).palette.action.hover,
  },
  // hide last border
  "&:last-child td, &:last-child th": {
    border: 0,
  },
}));

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  bgcolor: "background.paper",
  boxShadow: 24,
  p: 4,
};

export default function HomeCategoryTable({
  data,
  section,
}: {
  data: HomeCategory[];
  section: string;
}) {
  const dispatch = useAppDispatch();
  const [open, setOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<HomeCategory | null>(null);

  const handleOpen = () => {
    setSelectedCategory(null);
    formik.resetForm();
    setOpen(true);
  };

  const handleEdit = (category: HomeCategory) => {
    setSelectedCategory(category);
    formik.setValues({
      name: category.name || "",
      image: category.image || "",
      categoryId: category.categoryId || "",
      section: section,
    });
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedCategory(null);
    formik.resetForm();
  };

  const formik = useFormik({
    initialValues: {
      name: "",
      image: "",
      categoryId: "",
      section: section,
    },
    onSubmit: (values) => {
      if (selectedCategory && selectedCategory.id) {
          dispatch(updateHomeCategory({id: selectedCategory.id, data: values as HomeCategory}));
      } else {
          dispatch(createHomeCategory(values));
      }
      handleClose();
    },
  });

  return (
    <Box>
        <div className="flex justify-between items-center mb-4 p-2">
            <Typography variant="h5" sx={{fontWeight:'bold'}}>Danh sách danh mục</Typography>
            <Button
                variant="contained"
                startIcon={<Add />}
                onClick={handleOpen}
            >
                Thêm danh mục
            </Button>
        </div>
      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 700 }} aria-label="customized table">
          <TableHead>
            <TableRow>
              <StyledTableCell>STT</StyledTableCell>
              <StyledTableCell>Ảnh</StyledTableCell>
              <StyledTableCell align="right">Danh Mục</StyledTableCell>
              <StyledTableCell align="right">Cập Nhật</StyledTableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {data?.map((category, index) => (
              <StyledTableRow key={category.id}>
                <StyledTableCell component="th" scope="row">
                  {index + 1}
                </StyledTableCell>
                <StyledTableCell>
                  <img
                    className="w-20 rounded-md"
                    src={category.image}
                    alt={category.name}
                  />
                </StyledTableCell>
                <StyledTableCell align="right">
                  {category.categoryId}
                </StyledTableCell>
                <StyledTableCell align="right">
                  <IconButton color="primary" onClick={() => handleEdit(category)}>
                    <Edit />
                  </IconButton>
                </StyledTableCell>
              </StyledTableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2" mb={2}>
            {selectedCategory ? "Cập nhật danh mục" : "Thêm danh mục mới"}
          </Typography>
          <form onSubmit={formik.handleSubmit} className="space-y-4">
            <TextField
              fullWidth
              id="name"
              name="name"
              label="Tên danh mục (Hiển thị)"
              value={formik.values.name}
              onChange={formik.handleChange}
            />
            <TextField
              fullWidth
              id="categoryId"
              name="categoryId"
              label="Mã danh mục (categoryId)"
              value={formik.values.categoryId}
              onChange={formik.handleChange}
            />
             <TextField
              fullWidth
              id="image"
              name="image"
              label="Link Ảnh"
              value={formik.values.image}
              onChange={formik.handleChange}
            />
            <Button color="primary" variant="contained" fullWidth type="submit">
              {selectedCategory ? "Cập nhật" : "Thêm"}
            </Button>
          </form>
        </Box>
      </Modal>
    </Box>
  );
}

