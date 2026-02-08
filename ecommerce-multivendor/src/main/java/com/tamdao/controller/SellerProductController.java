package com.tamdao.controller;
import com.tamdao.response.ApiResponse;
import com.tamdao.utils.AppConstants;

import com.tamdao.dto.resquest.CreateProductRequest;
import com.tamdao.entity.Product;
import com.tamdao.entity.Seller;
import com.tamdao.exception.ProductException;
import com.tamdao.service.ProductService;
import com.tamdao.service.SellerService;
import lombok.RequiredArgsConstructor;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/sellers/products")
public class SellerProductController {

    private final ProductService productService;
    private final SellerService sellerService;

    @GetMapping
    public ResponseEntity<ApiResponse<Page<Product>>> getProductBySellerId(
        @RequestHeader("Authorization") String jwt,
        @RequestParam(defaultValue = "0") Integer pageNumber
    ) throws Exception {

        Seller seller = sellerService.getSellerProfile(jwt);

        Page<Product> products = productService.getProductBySellerId(seller.getId(), pageNumber);
        return ResponseEntity.ok(new ApiResponse<>(true, AppConstants.MSG_SUCCESS, products));

    }


    @PostMapping
    public ResponseEntity<ApiResponse<Product>> createProduct(
            @RequestBody @Valid CreateProductRequest request,
            @RequestHeader("Authorization") String jwt
            ) throws Exception {
        Seller seller = sellerService.getSellerProfile(jwt);

        Product product = productService.createProduct(request, seller);
        return ResponseEntity.status(HttpStatus.CREATED).body(new ApiResponse<>(true, AppConstants.MSG_PRODUCT_CREATED, product));

    }

    @DeleteMapping("/{productId}")
    public ResponseEntity<Void> deleteProduct(
            @PathVariable Long productId,
            @RequestHeader("Authorization") String jwt
    ) throws Exception {
        Seller seller = sellerService.getSellerProfile(jwt);
        productService.deleteProduct(productId, seller.getId());
        return ResponseEntity.noContent().build();
    }

    @PutMapping("/{productId}")
    public ResponseEntity<ApiResponse<Product>> updateProduct(
            @PathVariable Long productId,
            @RequestBody Product product,
            @RequestHeader("Authorization") String jwt
    ) throws Exception {
        Seller seller = sellerService.getSellerProfile(jwt);
        Product updatedProduct = productService.updateproduct(productId, product, seller.getId());
        return ResponseEntity.ok(new ApiResponse<>(true, AppConstants.MSG_PRODUCT_UPDATED, updatedProduct));
    }

    @PatchMapping("/{productId}/stock")
    public ResponseEntity<ApiResponse<Product>> updateProductStock(
            @PathVariable Long productId,
            @RequestHeader("Authorization") String jwt
    ) throws Exception {
        Seller seller = sellerService.getSellerProfile(jwt);
        Product updatedProduct = productService.updateProductStock(productId, seller.getId());
        return ResponseEntity.ok(new ApiResponse<>(true, AppConstants.MSG_PRODUCT_UPDATED, updatedProduct));
    }

}
