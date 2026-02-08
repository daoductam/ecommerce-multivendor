import React, { useEffect, useState } from "react";
import "./ProductCard.css";
import { clear } from "console";
import { Button } from "@mui/material";
import { Favorite, ModeComment } from "@mui/icons-material";
import { teal } from "@mui/material/colors";
import { Product } from "../../../types/ProductTypes";
import { useNavigate } from "react-router-dom";
import { useAppDispatch } from "../../../State/Store";
import { addProductToWishlist } from "../../../State/customer/wishlistSlice";
// const images = [
//   "https://th.bing.com/th/id/OIP.hLafjvQ39_HZfG3H5RKotgHaJ4?o=7&cb=ucfimg2rm=3&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3",
//   "https://product.hstatic.net/200000690725/product/52932808224_167c29959b_o_406fef45595e41daa76e23fa0ff9d13c_master.jpg",
//   "https://theme.hstatic.net/200000690725/1001078549/14/home_category_2_img.jpg?v=995",
// ];
const ProductCard = ({ item }: { item: Product }) => {
  const [currentImage, setCurrentImage] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  useEffect(() => {
    let interval: any;
    if (isHovered) {
      interval = setInterval(() => {
        setCurrentImage((prevImage) => (prevImage + 1) % item.images.length);
      }, 1000);
    } else if (interval) {
      clearInterval(interval);
      interval = null;
    }

    return () => clearInterval(interval);
  }, [isHovered]);

  const handleWishlist = (event: any) => {
    event.stopPropagation();
    item.id &&
      dispatch(
        addProductToWishlist({
          productId: item.id || 1,
        }),
      );
  };

  return (
    <div>
      <div
        onClick={() =>
          navigate(
            `/product-details/${item.category?.categoryId}/${encodeURIComponent(item.title)}/${item.id}`,
          )
        }
        className="group px-4 relative"
      >
        <div
          className="card"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {item.images.map((item, index) => (
            <img
              className="card-media object-top"
              src={item}
              alt=""
              style={{
                transform: `translateX(${(index - currentImage) * 100}%)`,
              }}
            />
          ))}

          {isHovered && (
            <div className="indicator flex flex-col items-center space-y-2">
              <div className="flex gap-3">
                <Button
                  onClick={(e) => handleWishlist(e)}
                  variant="contained"
                  color="secondary"
                >
                  <Favorite sx={{ color: teal[500] }} />
                </Button>
                <Button variant="contained" color="secondary">
                  <ModeComment sx={{ color: teal[500] }} />
                </Button>
              </div>
            </div>
          )}
        </div>
        <div className="details pt-3 space-y-1 group-hover-effect rounded-md">
          <div className="name">
            <h1>{item.seller?.businessDetails.businessName}</h1>
            <p>{item.title}</p>
          </div>
          <div className="price flex items-center gap-3">
            <span className="font-sans text-gray-800">{item.sellingPrice}</span>
            <span className="thin-line-through text-gray-400">
              {item.mrpPrice}
            </span>
            <span className="text-primary-color font-semibold">
              {item.discountPercent}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
