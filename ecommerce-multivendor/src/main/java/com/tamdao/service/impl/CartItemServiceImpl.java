package com.tamdao.service.impl;

import com.tamdao.entity.CartItem;
import com.tamdao.entity.User;
import com.tamdao.repository.CartItemRepository;
import com.tamdao.service.CartItemService;
import com.tamdao.utils.AppConstants;
import com.tamdao.exception.UserException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Transactional
public class CartItemServiceImpl implements CartItemService {

    private final CartItemRepository cartItemRepository;

    @Override
    public CartItem updateCartItem(Long userId, Long id, CartItem cartItem) throws Exception {
        CartItem item = findCartItemById(id);

        User cartOwner = item.getCart().getUser();

        if (cartOwner.getId().equals(userId)) {
            item.setQuantity(cartItem.getQuantity());
            item.setMrpPrice((long) item.getQuantity() * item.getProduct().getMrpPrice());
            item.setSellingPrice((long) item.getQuantity() * item.getProduct().getSellingPrice());

            return cartItemRepository.save(item);
        }
        throw new UserException(AppConstants.ERROR_CART_ITEM_ACCESS_DENIED);
    }

    @Override
    public void removeCartItem(Long userId, Long cartItemId) throws Exception {
        CartItem item = findCartItemById(cartItemId);

        User cartOwner = item.getCart().getUser();

        if (cartOwner.getId().equals(userId)) {
            cartItemRepository.delete(item);
        } else {
            throw new UserException(AppConstants.ERROR_CART_ITEM_ACCESS_DENIED);
        }
    }

    @Override
    public CartItem findCartItemById(Long id) throws Exception {
        return cartItemRepository.findById(id)
                .orElseThrow(() -> new UserException(AppConstants.ERROR_CART_ITEM_NOT_FOUND + id));
    }
}
