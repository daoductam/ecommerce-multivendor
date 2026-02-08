package com.tamdao.controller;
import com.tamdao.response.ApiResponse;
import com.tamdao.utils.AppConstants;

import com.tamdao.entity.Product;
import com.tamdao.entity.User;
import com.tamdao.entity.Wishlist;
import com.tamdao.service.ProductService;
import com.tamdao.service.UserService;
import com.tamdao.service.WishlistService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/wishlist")
public class WishlistController {

    private final WishlistService wishlistService;
    private final UserService userService;
    private final ProductService productService;

    @GetMapping
    public ResponseEntity<ApiResponse<Wishlist>> getWishlistByUserId(
            @RequestHeader("Authorization") String jwt
    ) throws Exception {

        User user = userService.findUserByJwtToken(jwt);
        Wishlist wishlist = wishlistService.getWishlistByUserId(user);
        return ResponseEntity.ok(new ApiResponse<>(true, AppConstants.MSG_SUCCESS, wishlist));
    }

    @PostMapping("/add-product/{productId}")
    public ResponseEntity<ApiResponse<Wishlist>> addProductToWishlist(
            @PathVariable Long productId,
            @RequestHeader("Authorization") String jwt
    ) throws Exception {

        Product product = productService.findProductById(productId);
        User user = userService.findUserByJwtToken(jwt);
        Wishlist updatedWishList = wishlistService.addProductToWishlist(
                user,
                product
        );
        return ResponseEntity.ok(new ApiResponse<>(true, AppConstants.MSG_ITEM_ADDED_TO_WISHLIST, updatedWishList));
    }
}
