package com.tamdao.controller;

import com.tamdao.dto.response.PaymentLinkResponse;
import com.tamdao.response.ApiResponse;
import com.tamdao.entity.*;
import com.tamdao.service.*;
import com.tamdao.utils.AppConstants;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RequiredArgsConstructor
@RestController
@RequestMapping("/api/payment")
public class PaymentController {

    private final PaymentService paymentService;
    private final UserService userService;
    private final SellerService sellerService;
    private final SellerReportService sellerReportService;
    private final TransactionService transactionService;

    @PostMapping("/{paymentMethod}")
    public ResponseEntity<ApiResponse<PaymentLinkResponse>> createPaymentLink(
            @PathVariable String paymentMethod,
            @RequestBody PaymentOrder paymentOrder,
            @RequestHeader("Authorization") String jwt
    ) throws Exception {

        User user = userService.findUserByJwtToken(jwt);
        
        PaymentLinkResponse res = paymentService.createPaymentLink(user, paymentOrder.getAmount(), paymentOrder.getId(), paymentMethod);
        
        return ResponseEntity.ok(new ApiResponse<>(true, AppConstants.MSG_PAYMENT_SUCCESS, res));
    }

    @GetMapping("/{paymentId}")
    public ResponseEntity<ApiResponse<Void>> paymentSuccessHandler(
            @PathVariable String paymentId,
            @RequestParam String paymentLinkId,
            @RequestHeader("Authorization") String jwt
    ) throws Exception {

        PaymentOrder paymentOrder = paymentService
                .getPaymentOrderByPaymentId(paymentLinkId);

        boolean paymentSuccess= paymentService.proceedPaymentOrder(
                paymentOrder,
                paymentId,
                paymentLinkId
        );

        if (paymentSuccess) {
            for (Order order : paymentOrder.getOrders()) {
                transactionService.createTransaction(order);
                Seller seller = sellerService.getSellerById(order.getSellerId());
                SellerReport report = sellerReportService.getSellerReport(seller);
                report.setTotalOrders(report.getTotalOrders() + 1);
                report.setTotalEarnings(report.getTotalEarnings() + order.getTotalSellingPrice());
                report.setTotalSales(report.getTotalSales() + order.getOrderItems().stream()
                        .mapToLong(OrderItem::getQuantity).sum());
                sellerReportService.updateSellerReport(report);


            }
            return ResponseEntity.status(HttpStatus.CREATED).body(new ApiResponse<>(true, AppConstants.MSG_PAYMENT_SUCCESS));
        }

        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(new ApiResponse<>(false, AppConstants.ERROR_PAYMENT_FAILED));
    }
}
