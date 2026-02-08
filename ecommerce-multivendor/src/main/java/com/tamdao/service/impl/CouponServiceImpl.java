package com.tamdao.service.impl;

import com.tamdao.entity.Cart;
import com.tamdao.entity.Coupon;
import com.tamdao.entity.User;
import com.tamdao.exception.CouponException;
import com.tamdao.repository.CartRepository;
import com.tamdao.repository.CouponRepository;
import com.tamdao.repository.UserRepository;
import com.tamdao.service.CouponService;
import com.tamdao.utils.AppConstants;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class CouponServiceImpl implements CouponService {

    private final CouponRepository couponRepository;
    private final CartRepository cartRepository;
    private final UserRepository userRepository;

    @Override
    public Cart applyCoupon(String code, double orderValue, User user) throws Exception {
        Coupon coupon = couponRepository.findByCode(code);

        Cart cart = cartRepository.findByUserId(user.getId());

        if (coupon == null) {
            throw new CouponException(AppConstants.ERROR_COUPON_NOT_VALID);
        }
        if (user.getUsedCoupons().contains(coupon)) {
            throw new CouponException(AppConstants.ERROR_COUPON_ALREADY_USED);
        }
        if (orderValue < coupon.getMinimumOrderValue()) {
            throw new CouponException(AppConstants.ERROR_COUPON_MIN_ORDER_VALUE + coupon.getMinimumOrderValue());
        }
        
        if (coupon.isActive() &&
                LocalDate.now().isAfter(coupon.getValidityStartDate()) &&
                LocalDate.now().isBefore(coupon.getValidityEndDate())) {

            user.getUsedCoupons().add(coupon);
            userRepository.save(user);

            Long discountedPrice = (cart.getTotalSellingPrice() * coupon.getDiscountPercentTage()) / 100;

            cart.setTotalSellingPrice(cart.getTotalSellingPrice() - discountedPrice);
            cart.setCouponCode(code);
            return cartRepository.save(cart);
        }
        throw new CouponException(AppConstants.ERROR_COUPON_EXPIRED_OR_INACTIVE);
    }

    @Override
    public Cart removeCoupon(String code, User user) throws Exception {
        Coupon coupon = couponRepository.findByCode(code);

        if (coupon == null) {
            throw new CouponException(AppConstants.ERROR_COUPON_NOT_FOUND);
        }
        Cart cart = cartRepository.findByUserId(user.getId());
        Long discountedPrice = (cart.getTotalSellingPrice() * coupon.getDiscountPercentTage()) / 100;

        cart.setTotalSellingPrice(cart.getTotalSellingPrice() + discountedPrice);
        cart.setCouponCode(null);

        return cartRepository.save(cart);
    }


    @Override
    public Coupon findCouponById(Long id) throws Exception {
        return couponRepository.findById(id)
                .orElseThrow(() -> new CouponException(AppConstants.ERROR_COUPON_NOT_FOUND));
    }

    @Override
    @PreAuthorize("hasRole ('ADMIN')")
    public Coupon createCoupon(Coupon coupon) {
        return couponRepository.save(coupon);
    }

    @Override
    public List<Coupon> findAllCoupons() {
        return couponRepository.findAll();
    }

    @Override
    @PreAuthorize("hasRole ('ADMIN')")
    public void deleteCoupon(Long id) throws Exception {
        findCouponById(id);
        couponRepository.deleteById(id);
    }
}
