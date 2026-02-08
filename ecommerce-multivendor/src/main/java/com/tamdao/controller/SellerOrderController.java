package com.tamdao.controller;
import com.tamdao.response.ApiResponse;
import com.tamdao.utils.AppConstants;

import com.tamdao.domain.OrderStatus;
import com.tamdao.entity.Order;
import com.tamdao.entity.Seller;
import com.tamdao.service.OrderService;
import com.tamdao.service.SellerService;
import lombok.RequiredArgsConstructor;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/seller/orders")
public class SellerOrderController {

    private final OrderService orderService;
    private final SellerService sellerService;

    @GetMapping
    public ResponseEntity<ApiResponse<Page<Order>>> getAllOrderHandler(
            @RequestHeader("Authorization") String jwt,
            @RequestParam(defaultValue = "0") Integer pageNumber
    ) throws Exception {
        Seller seller = sellerService.getSellerProfile(jwt);
        Page<Order> orders = orderService.sellersOrder(seller.getId(), pageNumber);

        return ResponseEntity.ok(new ApiResponse<>(true, AppConstants.MSG_SUCCESS, orders));
    }


    @PatchMapping("/{orderId}/status/{orderStatus}")
    public ResponseEntity<ApiResponse<Order>> updateOrderHandle(
            @RequestHeader("Authorization") String jwt,
            @PathVariable Long orderId,
            @PathVariable OrderStatus orderStatus
            ) throws Exception {
        Seller seller = sellerService.getSellerProfile(jwt);
        Order order = orderService.updateOrderStatus(orderId, orderStatus, seller.getId());

        return ResponseEntity.ok(new ApiResponse<>(true, AppConstants.MSG_STATUS_UPDATED, order));
    }


}
