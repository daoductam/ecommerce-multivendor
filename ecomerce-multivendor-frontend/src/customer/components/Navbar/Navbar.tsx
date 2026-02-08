import {
  Avatar,
  Badge,
  Box,
  Button,
  IconButton,
  Menu,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import SearchIcon from "@mui/icons-material/Search";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import {
  AddShoppingCart,
  Dashboard,
  FavoriteBorder,
  Storefront,
} from "@mui/icons-material";
import CategorySheet from "./CategorySheet";
import { mainCategory } from "../../../data/category/mainCategory";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../../State/Store";
import { useSelector } from "react-redux";
import { fetchUserCart } from "../../../State/customer/cartSlice";
import { getWishlistByUserId } from "../../../State/customer/wishlistSlice";

const Navbar = () => {
  const theme = useTheme();
  const isLarge = useMediaQuery(theme.breakpoints.up("lg"));
  const [selectedCategory, setSelectedCategory] = useState("men");
  const [showCategorySheet, setShowCategorySheet] = useState(false);
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { auth, seller, cart, wishlist } = useAppSelector((store) => store);

  // Fetch cart and wishlist when user is logged in
  useEffect(() => {
    if (auth.jwt) {
      dispatch(fetchUserCart(auth.jwt));
      dispatch(getWishlistByUserId());
    }
  }, [auth.jwt, dispatch]);

  // Calculate cart items count
  const cartItemsCount = cart.cart?.cartItems?.length || 0;
  
  // Calculate wishlist items count
  const wishlistItemsCount = wishlist.wishlist?.products?.length || 0;

  return (
    <>
      <Box className="sticky top-0 left-0 right-0 bg-white" sx={{ zIndex: 2 }}>
        <div
          className="flex items-center justify-between px-5 lg:px-20 
        h-[70px] border-b"
        >
          <div className="flex items-center gap-9">
            <div className="flex items-center gap-2">
              {!isLarge && (
                <IconButton>
                  <MenuIcon />
                </IconButton>
              )}
              <h1
                onClick={() => navigate("/")}
                className="logo cursor-pointer text-lg md:text-2xl text-primary-color"
              >
                TamDao
              </h1>
            </div>
            <ul className="flex items-center font-medium text-gray-800">
              {mainCategory.map((item) => (
                <li
                  key={item.categoryId}
                  onMouseLeave={() => setShowCategorySheet(false)}
                  onMouseEnter={() => {
                    setShowCategorySheet(true);
                    setSelectedCategory(item.categoryId);
                  }}
                  className="mainCategory hover:text-primary-color 
                hover:border-b-2 h-[70px] px-4 border-primary-color 
                flex items-center"
                >
                  {item.name}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex gap-1 lg:gap-6 items-center">
            <IconButton>
              <SearchIcon />
            </IconButton>
            {auth.user || seller.profile ? (
              <Button
                onClick={() => navigate(seller.profile ? "/seller/account" : "/account/orders")}
                className="flex items-center gap-2"
              >
                <Avatar src="" sx={{ width: 29, height: 29 }} />
                <h1 className="font-semibold hidden lg:block">
                    {auth.user?.fullName || seller.profile?.sellerName}
                </h1>
              </Button>
            ) : auth.isLoggedIn ? (
                 <Button
                    onClick={() => navigate("/account/orders")}
                    className="flex items-center gap-2"
                  >
                    <Avatar src="" sx={{ width: 29, height: 29 }} />
                    <h1 className="font-semibold hidden lg:block">Tài khoản</h1>
                  </Button>
            ) : (
              <Button onClick={() => navigate("/login")} variant="contained">
                Đăng nhập
              </Button>
            )}
            <IconButton onClick={() => navigate("/wishlist")}>
              <Badge badgeContent={wishlistItemsCount} color="primary">
                <FavoriteBorder sx={{ fontSize: 29 }} />
              </Badge>
            </IconButton>
            <IconButton onClick={() => navigate("/cart")}>
              <Badge badgeContent={cartItemsCount} color="primary">
                <AddShoppingCart
                  className="text-gray-700"
                  sx={{ fontSize: 29 }}
                />
              </Badge>
            </IconButton>
            {isLarge && auth.user?.role !== "ROLE_ADMIN" && !seller.profile && (
              <Button
                onClick={() => navigate("/become-seller")}
                startIcon={<Storefront />}
                variant="outlined"
              >
                Trở thành Người bán
              </Button>
            )}
            {seller.profile && (
                <Button
                    onClick={() => navigate("/seller")}
                    startIcon={<Dashboard />}
                    variant="outlined"
                    color="success"
                >
                    Seller Dashboard
                </Button>
            )}
            {auth.user?.role === "ROLE_ADMIN" && (
                <Button
                    onClick={() => navigate("/admin")}
                    startIcon={<Dashboard />}
                    variant="outlined"
                    color="error"
                >
                    Admin Dashboard
                </Button>
            )}
          </div>
        </div>
        {showCategorySheet && (
          <div
            onMouseLeave={() => setShowCategorySheet(false)}
            onMouseEnter={() => setShowCategorySheet(true)}
            className="categorySheet absolute top-[4.41rem] left-20 right-20 border 
        "
          >
            <CategorySheet selectedCategory={selectedCategory} />
          </div>
        )}
      </Box>
    </>
  );
};

export default Navbar;
