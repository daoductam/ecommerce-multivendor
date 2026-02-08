package com.tamdao.controller;
import com.tamdao.response.ApiResponse;
import com.tamdao.utils.AppConstants;

import com.tamdao.domain.PaymentMethod;
import com.tamdao.dto.response.PaymentLinkResponse;
import com.tamdao.entity.*;
import com.tamdao.repository.PaymentOrderRepository;
import com.tamdao.service.*;
import lombok.RequiredArgsConstructor;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.parameters.P;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Set;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/orders")
public class OrderController {

    private final OrderService orderService;
    private final UserService userService;
    private final CartService cartService;
    private final SellerService sellerService;
    private final SellerReportService sellerReportService;
    private final PaymentService paymentService;
    private final PaymentOrderRepository paymentOrderRepository;


    @PostMapping
    public ResponseEntity<ApiResponse<PaymentLinkResponse>> createOrderHandler(
            @RequestBody Address shippingAddress,
            @RequestParam PaymentMethod paymentMethod,
            @RequestHeader("Authorization") String jwt
            ) throws Exception {

        User user  = userService.findUserByJwtToken(jwt);
        Cart cart = cartService.findUserCart(user);

        Set<Order> orders = orderService.createOrder(user, shippingAddress, cart);

        PaymentOrder paymentOrder = paymentService.createOrder(user, orders);

        PaymentLinkResponse response = paymentService.createPaymentLink(user,
                paymentOrder.getAmount(),
                paymentOrder.getId(),
                paymentMethod.toString());

        paymentOrder.setPaymentLinkId(response.getPaymentLinkId());
        paymentOrderRepository.save(paymentOrder);

        
        return ResponseEntity.ok(new ApiResponse<>(true, AppConstants.MSG_ORDER_CREATED, response));
    }

    @GetMapping("/user")
    public ResponseEntity<ApiResponse<Page<Order>>> usersOrderHistoryHandler(
            @RequestHeader("Authorization") String jwt,
            @RequestParam(defaultValue = "0") Integer pageNumber
    ) throws Exception {

        User user = userService.findUserByJwtToken(jwt);
        Page<Order> orders = orderService.usersOrderHistory(user.getId(), pageNumber);
        return ResponseEntity.ok(new ApiResponse<>(true, AppConstants.MSG_SUCCESS, orders));
    }


    @GetMapping("/{orderId}")
    public ResponseEntity<ApiResponse<Order>> getOrderById(@PathVariable Long orderId, @RequestHeader("Authorization") String jwt) throws Exception {

        Order orders = orderService.findOrderById(orderId);
        return ResponseEntity.ok(new ApiResponse<>(true, AppConstants.MSG_SUCCESS, orders));
    }

    @GetMapping("/item/{orderItemId}")
    public ResponseEntity<ApiResponse<OrderItem>> getOrderItemById(
            @PathVariable Long orderItemId,
            @RequestHeader("Authorization") String jwt
    ) throws Exception {
        OrderItem orderItem= orderService.getOrderItemById(orderItemId);
        return ResponseEntity.ok(new ApiResponse<>(true, AppConstants.MSG_SUCCESS, orderItem));
    }

    @PutMapping("/{orderId}/cancel")
    public ResponseEntity<ApiResponse<Order>> cancelOrder(
            @PathVariable Long orderId,
            @RequestHeader("Authorization") String jwt
    ) throws Exception {

        User user = userService.findUserByJwtToken(jwt);
        Order order = orderService.cancelOrder(orderId, user);

        Seller seller = sellerService.getSellerById(order.getSellerId());
        SellerReport report = sellerReportService.getSellerReport(seller);

        report.setCanceledOrders(report.getCanceledOrders() + 1);
        report.setTotalRefunds(report.getTotalRefunds() + order.getTotalSellingPrice());
        sellerReportService.updateSellerReport(report);


        return ResponseEntity.ok(new ApiResponse<>(true, AppConstants.MSG_ORDER_CANCELLED, order));

    }
}
