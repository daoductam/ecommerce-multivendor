import React from "react";
import SimilarProductCard from "./SimilarProductCard";
import { Product } from "../../../types/ProductTypes";

interface SimilarProductProps {
  products: Product[];
}

const SimilarProduct: React.FC<SimilarProductProps> = ({ products }) => {
  if (!products || products.length === 0) {
    return (
      <p className="text-gray-500 text-center py-8">
        Không có sản phẩm tương tự
      </p>
    );
  }

  return (
    <div className="grid lg:grid-cols-6 md:grid-cols-4 sm:grid-cols-2 grid-cols-1 justify-between gap-4 gap-y-8">
      {products.map((product) => (
        <SimilarProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default SimilarProduct;
