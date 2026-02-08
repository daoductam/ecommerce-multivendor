package com.tamdao.service.impl;

import com.tamdao.domain.OrderStatus;
import com.tamdao.domain.PaymentStatus;
import com.tamdao.entity.*;
import com.tamdao.exception.OrderException;
import com.tamdao.repository.AddressRepository;
import com.tamdao.repository.OrderItemRepository;
import com.tamdao.repository.OrderRepository;
import com.tamdao.repository.ProductRepository;
import com.tamdao.service.OrderService;
import com.tamdao.utils.AppConstants;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class OrderServiceImpl implements OrderService {

    private final OrderRepository orderRepository;
    private final AddressRepository addressRepository;
    private final OrderItemRepository orderItemRepository;
    private final ProductRepository productRepository;


    @Override
    public Set<Order> createOrder(User user, Address shippingAddress, Cart cart) {
        if (!user.getAddresses().contains(shippingAddress)) {
            user.getAddresses().add(shippingAddress);
        }
        Address address = addressRepository.save(shippingAddress);

        Map<Long, List<CartItem>> itemsBySeller = cart.getCartItems().stream()
                .collect(Collectors.groupingBy(item -> item.getProduct()
                        .getSeller().getId()));

        Set<Order> orders = new HashSet<>();

        for (Map.Entry<Long, List<CartItem>> entry : itemsBySeller.entrySet()) {
            Long sellerId = entry.getKey();
            List<CartItem> items = entry.getValue();

            Long totalOrderSellingPrice = items.stream().mapToLong(
                    CartItem::getSellingPrice
            ).sum();
            Long totalOrderMrpPrice = items.stream().mapToLong(
                    CartItem::getMrpPrice
            ).sum();
            int totalItem = items.stream().mapToInt(CartItem::getQuantity).sum();

            Order createdOrder = new Order();
            createdOrder.setUser(user);
            createdOrder.setSellerId(sellerId);
            createdOrder.setTotalMrpPrice(totalOrderMrpPrice);
            createdOrder.setTotalSellingPrice(totalOrderSellingPrice);
            createdOrder.setTotalItem(totalItem);
            createdOrder.setShippingAddress(address);
            createdOrder.setOrderStatus(OrderStatus.PENDING);
            createdOrder.getPaymentDetails().setStatus(PaymentStatus.PENDING);


            Order savedOrder = orderRepository.save(createdOrder);
            orders.add(savedOrder);

            List<OrderItem> orderItems = new ArrayList<>();

            for (CartItem item : items) {
                Product product = item.getProduct();
                int requestedQuantity = item.getQuantity();

                // Check and update stock
                if (product.getQuantity() < requestedQuantity) {
                    throw new RuntimeException("Product " + product.getTitle() + " is out of stock or insufficient quantity");
                }
                product.setQuantity(product.getQuantity() - requestedQuantity);
                if (product.getQuantity() == 0) {
                    product.setInStock(false);
                }
                productRepository.save(product);

                OrderItem orderItem = new OrderItem();
                orderItem.setOrder(savedOrder);
                orderItem.setMrpPrice(item.getMrpPrice());
                orderItem.setProduct(product);
                orderItem.setQuantity(requestedQuantity);
                orderItem.setSize(item.getSize());
                orderItem.setUserId(item.getUserId());
                orderItem.setSellingPrices(item.getSellingPrice());

                savedOrder.getOrderItems().add(orderItem);

                OrderItem savedOrderItem = orderItemRepository.save(orderItem);
                orderItems.add(savedOrderItem);
            }
        }
        return orders;
    }


    @Override
    public Order findOrderById(long id) throws Exception {
        return orderRepository.findById(id)
                .orElseThrow(() -> new OrderException(AppConstants.ERROR_ORDER_NOT_FOUND));
    }

    @Override
    public Page<Order> usersOrderHistory(Long userId, Integer pageNumber) {
        Pageable pageable = PageRequest.of(pageNumber, AppConstants.PAGE_SIZE, Sort.by("createdAt").descending());
        return orderRepository.findByUserId(userId, pageable);
    }

    @Override
    public Page<Order> sellersOrder(Long sellerId, Integer pageNumber) {
        Pageable pageable = PageRequest.of(pageNumber, AppConstants.PAGE_SIZE, Sort.by("createdAt").descending());
        return orderRepository.findBySellerId(sellerId, pageable);
    }

    @Override
    public Order updateOrderStatus(Long orderId, OrderStatus orderStatus, Long sellerId) throws Exception {
        Order order = findOrderById(orderId);
        if (!order.getSellerId().equals(sellerId)) {
            throw new OrderException(AppConstants.ERROR_ORDER_ACCESS_DENIED);
        }
        order.setOrderStatus(orderStatus);
        return orderRepository.save(order);
    }

    @Override
    public Order cancelOrder(Long orderId, User user) throws Exception {
        Order order = findOrderById(orderId);

        if (!user.getId().equals(order.getUser().getId())) {
            throw new OrderException(AppConstants.ERROR_ORDER_ACCESS_DENIED);
        }
        order.setOrderStatus(OrderStatus.CANCELED);
        return orderRepository.save(order);
    }

    @Override
    public OrderItem getOrderItemById(Long id) throws Exception {
        return orderItemRepository.findById(id)
                .orElseThrow(() -> new OrderException(AppConstants.ERROR_ORDER_ITEM_NOT_FOUND));
    }
}
