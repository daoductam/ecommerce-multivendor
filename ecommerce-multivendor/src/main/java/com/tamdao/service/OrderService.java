package com.tamdao.service;

import com.tamdao.domain.OrderStatus;
import com.tamdao.entity.*;
import org.springframework.data.domain.Page;

import java.util.List;
import java.util.Set;

public interface OrderService {

    Set<Order> createOrder(User user, Address shippingAddress, Cart cart);
    Order findOrderById(long id) throws Exception;
    Page<Order> usersOrderHistory(Long userId, Integer pageNumber);
    Page<Order> sellersOrder(Long sellerId, Integer pageNumber);

    Order updateOrderStatus(Long orderId, OrderStatus orderStatus, Long sellerId) throws Exception;
    Order cancelOrder(Long orderId, User user) throws Exception;
    OrderItem getOrderItemById(Long id) throws Exception;
}
