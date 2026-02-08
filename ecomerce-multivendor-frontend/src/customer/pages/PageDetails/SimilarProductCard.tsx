import React from "react";
import { useNavigate } from "react-router-dom";
import { Product } from "../../../types/ProductTypes";

interface SimilarProductCardProps {
  product: Product;
}

const SimilarProductCard: React.FC<SimilarProductCardProps> = ({ product }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    // Navigate to product details page
    const categoryPath = product.category?.categoryId || "product";
    navigate(`/product-details/${categoryPath}/${encodeURIComponent(product.title)}/${product.id}`);
  };

  return (
    <div onClick={handleClick} className="cursor-pointer">
      <div className="group px-4 relative">
        <div className="card">
          <img
            className="card-media object-top"
            src={product.images?.[0] || "https://via.placeholder.com/300"}
            alt={product.title}
          />
        </div>
        <div className="details pt-3 space-y-1 group-hover-effect rounded-md">
          <div className="name">
            <h1 className="font-medium">
              {product.seller?.businessDetails?.businessName || "Shop"}
            </h1>
            <p className="text-gray-600 text-sm line-clamp-1">{product.title}</p>
          </div>
          <div className="price flex items-center gap-3">
            <span className="font-sans text-gray-800">
              {product.sellingPrice?.toLocaleString("vi-VN")}đ
            </span>
            <span className="thin-line-through text-gray-400 text-sm">
              {product.mrpPrice?.toLocaleString("vi-VN")}đ
            </span>
            <span className="text-primary-color font-semibold text-sm">
              {product.discountPercent}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SimilarProductCard;
