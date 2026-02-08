package com.tamdao.controller;
import com.tamdao.response.ApiResponse;
import com.tamdao.utils.AppConstants;

import com.tamdao.entity.Product;
import com.tamdao.exception.ProductException;
import com.tamdao.service.ProductService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/products")
public class ProductController {

    private final ProductService productService;

    @GetMapping("/{productId}")
    public ResponseEntity<ApiResponse<Product>> getProductById(
            @PathVariable Long productId
    ) throws ProductException {
        Product product = productService.findProductById(productId);
        return ResponseEntity.ok(new ApiResponse<>(true, AppConstants.MSG_SUCCESS, product));
    }

    @GetMapping("/search")
    public ResponseEntity<ApiResponse<Page<Product>>> searchProduct(
            @RequestParam(required = false) String query,
            @RequestParam(defaultValue = "0") Integer pageNumber
    ) {
        Page<Product> products = productService.searchProducts(query, pageNumber);
        return ResponseEntity.ok(new ApiResponse<>(true, AppConstants.MSG_SUCCESS, products));
    }

    @GetMapping
    public ResponseEntity<ApiResponse<Page<Product>>> getAllProducts(
            @RequestParam(required = false) String category,
            @RequestParam(required = false) String brand,
            @RequestParam(required = false) String color,
            @RequestParam(required = false) String size,
            @RequestParam(required = false) Long minPrice,
            @RequestParam(required = false) Long maxPrice,
            @RequestParam(required = false) Integer minDiscount,
            @RequestParam(required = false) String sort,
            @RequestParam(required = false) String stock,
            @RequestParam(defaultValue = "0") Integer pageNumber


    ) {
        return ResponseEntity.ok(new ApiResponse<>(true, AppConstants.MSG_SUCCESS, productService.getAllProducts(category,
                brand,
                color,
                size,
                minPrice,
                maxPrice,
                minDiscount,
                sort,
                stock,
                pageNumber)));
    }

}
