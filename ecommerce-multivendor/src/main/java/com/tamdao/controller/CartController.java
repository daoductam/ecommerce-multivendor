package com.tamdao.controller;

import com.tamdao.response.ApiResponse;
import com.tamdao.dto.resquest.AddItemRequest;
import com.tamdao.entity.Cart;
import com.tamdao.entity.CartItem;
import com.tamdao.entity.Product;
import com.tamdao.entity.User;
import com.tamdao.service.CartItemService;
import com.tamdao.service.CartService;
import com.tamdao.service.ProductService;
import com.tamdao.service.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.tamdao.utils.AppConstants;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/cart")
public class CartController {

    private final CartService cartService;
    private final CartItemService cartItemService;
    private final UserService userService;
    private final ProductService productService;

    @GetMapping
    public ResponseEntity<ApiResponse<Cart>> findUserCartHandler(
            @RequestHeader("Authorization") String jwt
    ) throws Exception {
        User user = userService.findUserByJwtToken(jwt);

        Cart cart = cartService.findUserCart(user);

        return ResponseEntity.ok(new ApiResponse<>(true, AppConstants.MSG_SUCCESS, cart));
    }

    @PutMapping("/add")
    public ResponseEntity<ApiResponse<Cart>> addItemToCart(@RequestBody @Valid AddItemRequest request,
                                                   @RequestHeader("Authorization") String jwt) throws Exception {

        User user =  userService.findUserByJwtToken(jwt);
        Product product = productService.findProductById(request.getProductId());

        cartService.addCartItem(user,
                product,
                request.getSize(),
                request.getQuantity());
        
        Cart cart = cartService.findUserCart(user);

        return ResponseEntity.ok(new ApiResponse<>(true, AppConstants.MSG_ITEM_ADDED_TO_CART, cart));
    }

    @DeleteMapping("/item/{cartItemId}")
    public ResponseEntity<ApiResponse<Cart>> deleteCartItemHandler(
            @PathVariable Long cartItemId,
            @RequestHeader("Authorization") String jwt
    ) throws Exception {

        User user = userService.findUserByJwtToken(jwt);
        cartItemService.removeCartItem(user.getId(), cartItemId);
        
        Cart cart = cartService.findUserCart(user);

        return ResponseEntity.ok(new ApiResponse<>(true, AppConstants.MSG_ITEM_REMOVED_FROM_CART, cart));
    }

    @PutMapping("/item/{cartItemId}")
    public ResponseEntity<ApiResponse<Cart>> updateCartItemHandler(
            @PathVariable Long cartItemId,
            @RequestBody @Valid CartItem cartItem,
            @RequestHeader("Authorization") String jwt
    ) throws Exception {

        User user = userService.findUserByJwtToken(jwt);

        if (cartItem.getQuantity()>0) {
            cartItemService.updateCartItem(user.getId(),
                    cartItemId, cartItem);
        }
        
        Cart cart = cartService.findUserCart(user);

        return ResponseEntity.ok(new ApiResponse<>(true, AppConstants.MSG_SUCCESS, cart));
    }
}
