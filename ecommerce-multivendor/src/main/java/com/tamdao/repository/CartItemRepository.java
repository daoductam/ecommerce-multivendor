package com.tamdao.repository;

import com.tamdao.entity.Cart;
import com.tamdao.entity.CartItem;
import com.tamdao.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CartItemRepository extends JpaRepository<CartItem, Long> {

    CartItem findByCartAndProductAndSize(Cart cart, Product product, String size);
}
