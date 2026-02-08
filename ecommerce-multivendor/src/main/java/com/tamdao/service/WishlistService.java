package com.tamdao.service;

import com.tamdao.entity.Product;
import com.tamdao.entity.User;
import com.tamdao.entity.Wishlist;

public interface WishlistService {
    Wishlist createWishlist(User user);
    Wishlist getWishlistByUserId(User user);
    Wishlist addProductToWishlist(User user, Product product);
}
