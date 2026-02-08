package com.tamdao.controller;
import com.tamdao.response.ApiResponse;
import com.tamdao.utils.AppConstants;

import com.tamdao.entity.Cart;
import com.tamdao.entity.Coupon;
import com.tamdao.entity.User;
import com.tamdao.service.CartService;
import com.tamdao.service.CouponService;
import com.tamdao.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/coupons")
public class AdminCouponController {
    private final CouponService couponService;
    private final UserService userService;
    private final CartService cartService;

    @PostMapping("/apply")
    public ResponseEntity<ApiResponse<Cart>> applyCoupon(
            @RequestParam String apply,
            @RequestParam String code,
            @RequestParam double orderValue,
            @RequestHeader("Authorization") String jwt
    ) throws Exception {
        User user = userService.findUserByJwtToken(jwt);
        Cart cart;

        if (apply.equals("true")) {
            cart = couponService.applyCoupon(code, orderValue, user);

        } else  {
            cart = couponService.removeCoupon(code, user);
        }

        return ResponseEntity.ok(new ApiResponse<>(true, apply.equals("true") ? AppConstants.MSG_COUPON_APPLIED : AppConstants.MSG_COUPON_REMOVED, cart));
    }

    @PostMapping("/admin/create")
    public ResponseEntity<ApiResponse<Coupon>> createCoupon(@RequestBody Coupon coupon) {
        Coupon createdCoupon = couponService.createCoupon(coupon);
        return ResponseEntity.ok(new ApiResponse<>(true, AppConstants.MSG_COUPON_CREATED, createdCoupon));
    }

    @DeleteMapping("/admin/delete/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteCoupon(@PathVariable Long id) throws Exception {
        couponService.deleteCoupon(id);
        return ResponseEntity.ok(new ApiResponse<>(true, AppConstants.MSG_COUPON_DELETED));
    }

    @GetMapping("/admin/all")
    public ResponseEntity<ApiResponse<List<Coupon>>> getAllCoupons() {
        List<Coupon> coupons = couponService.findAllCoupons();
        return ResponseEntity.ok(new ApiResponse<>(true, AppConstants.MSG_SUCCESS, coupons));
    }
}
