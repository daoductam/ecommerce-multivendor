package com.tamdao.service;

import com.tamdao.dto.response.PaymentLinkResponse;
import com.tamdao.entity.Order;
import com.tamdao.entity.PaymentOrder;
import com.tamdao.entity.User;

import java.util.Set;

public interface PaymentService {
    PaymentOrder createOrder(User user, Set<Order> orders);

    PaymentOrder getPaymentOrderById(Long orderId) throws Exception;

    PaymentOrder getPaymentOrderByPaymentId(String orderId) throws Exception;

    Boolean proceedPaymentOrder(PaymentOrder paymentOrder,
                                String paymentId,
                                String paymentLinkId) throws Exception;

    PaymentLinkResponse createPaymentLink(User user, Long amount,
                                          Long orderId, String paymentMethod) throws Exception;
}
