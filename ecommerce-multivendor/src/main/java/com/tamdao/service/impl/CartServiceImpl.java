package com.tamdao.service.impl;

import com.tamdao.entity.Cart;
import com.tamdao.entity.CartItem;
import com.tamdao.entity.Product;
import com.tamdao.entity.User;
import com.tamdao.repository.CartItemRepository;
import com.tamdao.repository.CartRepository;
import com.tamdao.service.CartService;
import com.tamdao.utils.CalculationUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Transactional
public class CartServiceImpl implements CartService {

    private final CartRepository cartRepository;
    private final CartItemRepository cartItemRepository;

    @Override
    public CartItem addCartItem(User user, Product product, String size, int quantity) {
        Cart cart = findUserCart(user);

        CartItem existingItem = cartItemRepository.findByCartAndProductAndSize(cart, product, size);

        if (existingItem == null) {
            CartItem cartItem = new CartItem();
            cartItem.setProduct(product);
            cartItem.setQuantity(quantity);
            cartItem.setUserId(user.getId());
            cartItem.setSize(size);
            cartItem.setCart(cart);

            Long totalSellingPrice = (long) quantity * product.getSellingPrice();
            cartItem.setSellingPrice(totalSellingPrice);
            cartItem.setMrpPrice((long) quantity * product.getMrpPrice());

            cart.getCartItems().add(cartItem);
            return cartItemRepository.save(cartItem);
        } else {
            // Item exists, update quantity and prices
            int newQuantity = existingItem.getQuantity() + quantity;
            existingItem.setQuantity(newQuantity);
            existingItem.setSellingPrice((long) newQuantity * product.getSellingPrice());
            existingItem.setMrpPrice((long) newQuantity * product.getMrpPrice());
            
            return cartItemRepository.save(existingItem);
        }

    }

    @Override
    public Cart findUserCart(User user) {
        Cart cart = cartRepository.findByUserId(user.getId());

        Long totalMrpPrice = 0L;
        Long totalSellingPrice = 0L;
        int totalItem = 0;

        if (cart.getCartItems() != null) {
            for (CartItem cartItem : cart.getCartItems()) {
                totalMrpPrice += cartItem.getMrpPrice();
                totalSellingPrice += cartItem.getSellingPrice();
                totalItem += cartItem.getQuantity();
            }
        }

        cart.setTotalMrpPrice(totalMrpPrice);
        cart.setTotalItem(totalItem);
        cart.setTotalSellingPrice(totalSellingPrice);
        cart.setDiscount(CalculationUtil.calculateDiscountPercentage(totalMrpPrice.intValue(), totalSellingPrice.intValue()));

        
        return cartRepository.save(cart);
    }
}
