import React, { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup"; // Nếu bạn có dùng validation
import {
  FormControl,
  TextField,
  InputLabel,
  Select,
  MenuItem,
  Button,
  CircularProgress,
  IconButton,
  FormHelperText,
  Grid,
} from "@mui/material";
import AddPhotoAlternateIcon from "@mui/icons-material/AddPhotoAlternate";
import CloseIcon from "@mui/icons-material/Close";

// Giả lập data import (giữ nguyên các import của bạn)
import { menLevelTwo } from "../../../data/category/level-two/menLevelTwo";
import { womenLevelTwo } from "../../../data/category/level-two/womenLevelTwo";
import { furnitureLevelTwo } from "../../../data/category/level-two/furnitureLevelTwo";
import { electronicsLevelTwo } from "../../../data/category/level-two/electronicsLevelTwo";
import { menLevelThree } from "../../../data/category/level-three/menLevelThree";
import { womenLevelThree } from "../../../data/category/level-three/womenLevelThree";
import { furnitureLevelThree } from "../../../data/category/level-three/furnitureLevelThree";
import { electronicsLevelThree } from "../../../data/category/level-three/electronicsLevelThree";
import { colors } from "../../../data/filter/color";
import { uploadToCloudinary } from "../../../Util/uploadToCloudinary";
import { mainCategory } from "../../../data/category/mainCategory";
import { useNavigate, useParams } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../../State/Store";
import { createProduct, updateProduct } from "../../../State/seller/sellerProductSlice";
import { fetchProductById } from "../../../State/customer/ProductSlice";
import { useEffect } from "react";

const categoryTwo: { [key: string]: any[] } = {
  men: menLevelTwo,
  women: womenLevelTwo,
  kids: [],
  home_furniture: furnitureLevelTwo,
  beauty: [],
  electronics: electronicsLevelTwo,
};

const categoryThree: { [key: string]: any[] } = {
  men: menLevelThree,
  women: womenLevelThree,
  kids: [],
  home_furniture: furnitureLevelThree,
  beauty: [],
  electronics: electronicsLevelThree,
};

const sizes = ["S", "M", "L", "XL", "XXL", "Free Size"]; // Dữ liệu cho phần Size

const AddProductForm = () => {
  const [uploadImage, setUploadingImage] = useState(false);
  const [snackbarOpen, setOpenSnackbar] = useState(false);
  const dispatch = useAppDispatch();
  const { productId } = useParams();
  const { product } = useAppSelector((store) => store);
  const navigate = useNavigate();

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      title: productId && product.product ? product.product.title : "",
      description: productId && product.product ? product.product.description : "",
      mrpPrice: productId && product.product ? String(product.product.mrpPrice) : "",
      sellingPrice: productId && product.product ? String(product.product.sellingPrice) : "",
      quantity: productId && product.product ? String(product.product.quantity) : "",
      color: productId && product.product ? product.product.color : "",
      images: productId && product.product ? product.product.images : [],
      category: productId && product.product ? product.product.category?.parentCategory?.parentCategory?.categoryId || "" : "",
      category2: productId && product.product ? product.product.category?.parentCategory?.categoryId || "" : "",
      category3: productId && product.product ? product.product.category?.categoryId || "" : "",
      sizes: productId && product.product ? product.product.sizes : "",
    },
    // validationSchema: validationSchema, // Bạn nên định nghĩa validation message tiếng Việt ở đây
    onSubmit: async (values) => {
      console.log("Dữ liệu Form:", values);
      try {
        if (productId) {
          const updateRequest = {
            ...values,
            mrpPrice: Number(values.mrpPrice),
            sellingPrice: Number(values.sellingPrice),
            quantity: Number(values.quantity),
            category: {
              categoryId: values.category3,
              parentCategory: {
                categoryId: values.category2,
                parentCategory: {
                  categoryId: values.category,
                },
              },
            },
          };
          delete (updateRequest as any).category2;
          delete (updateRequest as any).category3;

          await dispatch(
            updateProduct({
              productId: Number(productId),
              request: updateRequest,
              jwt: localStorage.getItem("jwt"),
            })
          ).unwrap();
        } else {
          await dispatch(
            createProduct({ request: values, jwt: localStorage.getItem("jwt") })
          ).unwrap();
        }
        navigate("/seller/products");
      } catch (error) {
        console.error("Lỗi khi xử lý sản phẩm:", error);
      }
    },
  });

  useEffect(() => {
    if (productId) {
      dispatch(fetchProductById(Number(productId)));
    }
  }, [productId]);

  const handleImageChange = async (event: any) => {
    const file = event.target.files[0];
    if (file) {
      setUploadingImage(true);
      const image = await uploadToCloudinary(file);
      if (image) {
        formik.setFieldValue("images", [...formik.values.images, image]);
      }
      setUploadingImage(false);
    }
  };

  const handleRemoveImage = (index: number) => {
    const updatedImages = [...formik.values.images];
    updatedImages.splice(index, 1);
    formik.setFieldValue("images", updatedImages);
  };

  return (
    <div>
      <form onSubmit={formik.handleSubmit} className="space-y-4 p-4">
        <Grid container spacing={2}>
          {/* --- PHẦN TẢI ẢNH (IMAGE UPLOAD SECTION) --- */}
          <Grid className="flex flex-wrap gap-5" size={{ xs: 12 }}>
            <input
              type="file"
              accept="image/*"
              id="fileInput"
              style={{ display: "none" }}
              onChange={handleImageChange}
            />

            <label className="relative" htmlFor="fileInput">
              <span className="w-24 h-24 cursor-pointer flex items-center justify-center p-3 border rounded-md border-gray-400">
                <AddPhotoAlternateIcon className="text-gray-700" />
              </span>
              {uploadImage && (
                <div className="absolute left-0 right-0 top-0 bottom-0 w-24 h-24 flex justify-center items-center bg-white bg-opacity-70">
                  <CircularProgress />
                </div>
              )}
            </label>

            <div className="flex flex-wrap gap-2">
              {formik.values.images.map((image, index) => (
                <div className="relative" key={index}>
                  <img
                    className="w-24 h-24 object-cover rounded-md border"
                    src={image}
                    alt={`Ảnh sản phẩm ${index + 1}`}
                  />
                  <IconButton
                    onClick={() => handleRemoveImage(index)}
                    size="small"
                    color="error"
                    sx={{
                      position: "absolute",
                      top: 0,
                      right: 0,
                      backgroundColor: "rgba(255,255,255,0.7)",
                    }}
                  >
                    <CloseIcon fontSize="small" />
                  </IconButton>
                </div>
              ))}
            </div>
          </Grid>

          {/* --- TIÊU ĐỀ & MÔ TẢ (TITLE & DESCRIPTION) --- */}
          <Grid size={{ xs: 12 }}>
            <TextField
              fullWidth
              id="title"
              name="title"
              label="Tiêu đề sản phẩm"
              value={formik.values.title}
              onChange={formik.handleChange}
              error={formik.touched.title && Boolean(formik.errors.title)}
              helperText={formik.touched.title && formik.errors.title}
              required
            />
          </Grid>
          <Grid size={{ xs: 12 }}>
            <TextField
              multiline
              rows={4}
              fullWidth
              id="description"
              name="description"
              label="Mô tả chi tiết"
              value={formik.values.description}
              onChange={formik.handleChange}
              error={
                formik.touched.description && Boolean(formik.errors.description)
              }
              helperText={
                formik.touched.description && formik.errors.description
              }
              required
            />
          </Grid>

          {/* --- GIÁ CẢ (PRICE SECTION) --- */}
          <Grid size={{ xs: 12, md: 4, lg: 4 }}>
            <TextField
              fullWidth
              id="mrp_price"
              name="mrpPrice"
              label="Giá niêm yết (Giá gốc)"
              type="number"
              value={formik.values.mrpPrice}
              onChange={formik.handleChange}
              error={formik.touched.mrpPrice && Boolean(formik.errors.mrpPrice)}
              helperText={formik.touched.mrpPrice && formik.errors.mrpPrice}
              required
            />
          </Grid>
          <Grid size={{ xs: 12, md: 4, lg: 4 }}>
            <TextField
              fullWidth
              id="sellingPrice"
              name="sellingPrice"
              label="Giá bán thực tế"
              type="number"
              value={formik.values.sellingPrice}
              onChange={formik.handleChange}
              error={
                formik.touched.sellingPrice &&
                Boolean(formik.errors.sellingPrice)
              }
              helperText={
                formik.touched.sellingPrice && formik.errors.sellingPrice
              }
              required
            />
          </Grid>

          {/* --- SỐ LƯỢNG (QUANTITY) --- */}
          <Grid size={{ xs: 12, md: 4, lg: 4 }}>
            <TextField
              fullWidth
              id="quantity"
              name="quantity"
              label="Số lượng tồn kho"
              type="number"
              value={formik.values.quantity}
              onChange={formik.handleChange}
              error={formik.touched.quantity && Boolean(formik.errors.quantity)}
              helperText={formik.touched.quantity && formik.errors.quantity}
              required
            />
          </Grid>

          {/* --- THUỘC TÍNH: MÀU & SIZE --- */}
          <Grid size={{ xs: 12, md: 6, lg: 6 }}>
            <FormControl
              fullWidth
              error={formik.touched.color && Boolean(formik.errors.color)}
              required
            >
              <InputLabel id="color-label">Màu sắc</InputLabel>
              <Select
                labelId="color-label"
                id="color"
                name="color"
                value={formik.values.color}
                onChange={formik.handleChange}
                label="Màu sắc"
              >
                <MenuItem value="">
                  <em>Không chọn</em>
                </MenuItem>
                {colors.map((color, index) => (
                  <MenuItem value={color.name} key={index}>
                    <div className="flex gap-3 items-center">
                      <span
                        style={{ backgroundColor: color.hex }}
                        className={`h-5 w-5 rounded-full border ${
                          color.name === "White"
                            ? "border-gray-300"
                            : "border-transparent"
                        }`}
                      ></span>
                      <p>{color.name}</p>
                    </div>
                  </MenuItem>
                ))}
              </Select>
              {formik.touched.color && formik.errors.color && (
                <FormHelperText>{formik.errors.color}</FormHelperText>
              )}
            </FormControl>
          </Grid>

          {/* --- SIZE SECTION --- */}
          <Grid size={{ xs: 12, md: 6, lg: 6 }}>
            <FormControl
              fullWidth
              error={formik.touched.sizes && Boolean(formik.errors.sizes)}
              required
            >
              <InputLabel id="size-label">Kích thước (Size)</InputLabel>
              <Select
                labelId="size-label"
                id="sizes"
                name="sizes"
                value={formik.values.sizes}
                onChange={formik.handleChange}
                label="Kích thước (Size)"
              >
                <MenuItem value="">
                  <em>Không chọn</em>
                </MenuItem>
                {sizes.map((size, index) => (
                  <MenuItem value={size} key={index}>
                    {size}
                  </MenuItem>
                ))}
              </Select>
              {formik.touched.sizes && formik.errors.sizes && (
                <FormHelperText>{formik.errors.sizes}</FormHelperText>
              )}
            </FormControl>
          </Grid>

          {/* --- DANH MỤC (CATEGORIES) --- */}

          {/* Cấp 1 */}
          <Grid size={{ xs: 12, md: 4, lg: 4 }}>
            <FormControl
              fullWidth
              error={formik.touched.category && Boolean(formik.errors.category)}
              required
            >
              <InputLabel id="category-label">Danh mục chính</InputLabel>
              <Select
                labelId="category-label"
                id="category"
                name="category"
                value={formik.values.category}
                onChange={(e) => {
                  formik.setFieldValue("category", e.target.value);
                  formik.setFieldValue("category2", "");
                  formik.setFieldValue("category3", "");
                }}
                label="Danh mục chính"
              >
                {mainCategory.map((item) => (
                  <MenuItem value={item.categoryId} key={item.categoryId}>
                    {item.name}
                  </MenuItem>
                ))}
              </Select>
              {formik.touched.category && formik.errors.category && (
                <FormHelperText>{formik.errors.category}</FormHelperText>
              )}
            </FormControl>
          </Grid>

          {/* Cấp 2 */}
          <Grid size={{ xs: 12, md: 4, lg: 4 }}>
            <FormControl
              fullWidth
              error={
                formik.touched.category2 && Boolean(formik.errors.category2)
              }
            >
              <InputLabel id="category2-label">Danh mục phụ</InputLabel>
              <Select
                labelId="category2-label"
                id="category2"
                name="category2"
                value={formik.values.category2}
                onChange={(e) => {
                  formik.setFieldValue("category2", e.target.value);
                  formik.setFieldValue("category3", "");
                }}
                label="Danh mục phụ"
                disabled={!formik.values.category} // Khóa nếu chưa chọn cấp 1
              >
                {formik.values.category &&
                  categoryTwo[formik.values.category]?.map((item) => (
                    <MenuItem
                      value={item.categoryId}
                      key={item.categoryId || item.name}
                    >
                      {item.name}
                    </MenuItem>
                  ))}
              </Select>
              {formik.touched.category2 && formik.errors.category2 && (
                <FormHelperText>{formik.errors.category2}</FormHelperText>
              )}
            </FormControl>
          </Grid>

          {/* Cấp 3 */}
          <Grid size={{ xs: 12, md: 4, lg: 4 }}>
            <FormControl
              fullWidth
              error={
                formik.touched.category3 && Boolean(formik.errors.category3)
              }
            >
              <InputLabel id="category3-label">Danh mục chi tiết</InputLabel>
              <Select
                labelId="category3-label"
                id="category3"
                name="category3"
                value={formik.values.category3}
                onChange={formik.handleChange}
                label="Danh mục chi tiết"
                disabled={!formik.values.category2} // Khóa nếu chưa chọn cấp 2
              >
                {formik.values.category &&
                  categoryThree[formik.values.category]
                    ?.filter(
                      (item: any) =>
                        item.parentCategoryId === formik.values.category2,
                    )
                    .map((item: any) => (
                      <MenuItem
                        value={item.categoryId}
                        key={item.categoryId || item.name}
                      >
                        {item.name}
                      </MenuItem>
                    ))}
              </Select>
              {formik.touched.category3 && formik.errors.category3 && (
                <FormHelperText>{formik.errors.category3}</FormHelperText>
              )}
            </FormControl>
          </Grid>

          {/* --- NÚT GỬI (SUBMIT BUTTON) --- */}
          <Grid size={{ xs: 12 }}>
            <Button
              sx={{ p: "14px" }}
              color="primary"
              variant="contained"
              fullWidth
              type="submit"
              disabled={formik.isSubmitting}
            >
              {formik.isSubmitting ? (
                <CircularProgress size={24} color="inherit" />
              ) : productId ? (
                "Cập nhật sản phẩm"
              ) : (
                "Thêm sản phẩm"
              )}
            </Button>
          </Grid>
        </Grid>
      </form>
    </div>
  );
};

export default AddProductForm;
