package com.tamdao.service;

import com.tamdao.entity.Cart;
import com.tamdao.entity.CartItem;
import com.tamdao.entity.Product;
import com.tamdao.entity.User;

public interface CartService {

    CartItem addCartItem(
            User user,
            Product product,
            String size,
            int quantity
    );

    Cart findUserCart(User user);
}
