package com.tamdao.service;

import com.tamdao.dto.resquest.CreateProductRequest;
import com.tamdao.entity.Product;
import com.tamdao.entity.Seller;
import com.tamdao.exception.ProductException;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

public interface ProductService {
    Product createProduct(CreateProductRequest request, Seller seller);
    void  deleteProduct(Long productId, Long sellerId) throws ProductException;
    Product updateproduct(Long productId, Product product, Long sellerId) throws ProductException;
    Product findProductById(Long productId) throws ProductException;
    Page<Product> searchProducts(String query, Integer pageNumber);
    Page<Product> getAllProducts(
            String category,
            String brand,
            String colors,
            String sizes,
            Long minPrice,
            Long maxPrice,
            Integer minDiscount,
            String sort,
            String stock,
            Integer pageNumber
    );
    Page<Product> getProductBySellerId(Long sellerId, Integer pageNumber);

    Product updateProductStock(Long productId, Long sellerId) throws ProductException;

}
