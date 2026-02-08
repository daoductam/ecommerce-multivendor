package com.tamdao.utils;

public class AppConstants {
    public static final String SIGNING_PREFIX = "signing_";
    public static final String SELLER_PREFIX = "seller_";
    
    public static final int DEFAULT_DISCOUNT_PERCENTAGE = 10;
    public static final int PAGE_SIZE = 10;

    
    public static final String MSG_REGISTER_SUCCESS = "Register success";
    public static final String MSG_LOGIN_SUCCESS = "Login success";
    public static final String MSG_OTP_SENT = "OTP sent successfully";
    
    public static final String EMAIL_SUBJECT_OTP = "TamDao E-commerce: Login/Signup OTP";
    public static final String EMAIL_BODY_OTP_PREFIX = "Your login/signup OTP is: ";
    
    public static final String ERROR_INVALID_OTP = "Invalid OTP";
    public static final String ERROR_USER_NOT_FOUND = "User not found with provided email";
    public static final String ERROR_SELLER_NOT_FOUND = "Seller not found";
    
    public static final String MSG_VERIFICATION_SUCCESS = "Verification success";
    public static final String MSG_SELLER_CREATED_VERIFY = "Seller created successfully, please verify email";
    public static final String MSG_SUCCESS = "Success";
    public static final String MSG_UPDATED_SUCCESS = "Updated successfully";
    
    public static final String EMAIL_SUBJECT_SELLER_VERIFICATION = "TamDao Seller Verification";
    public static final String EMAIL_BODY_SELLER_VERIFICATION = "Welcome to TamDao, please verify your account using this link: ";
    
    public static final String FRONTEND_VERIFY_SELLER_URL = "http://localhost:3000/verify-seller/";
    
    public static final String MSG_PAYMENT_SUCCESS = "Payment successful";
    public static final String ERROR_PAYMENT_FAILED = "Payment failed";
    
    public static final String MSG_ITEM_ADDED_TO_CART = "Item added to cart successfully";
    public static final String MSG_ITEM_REMOVED_FROM_CART = "Item removed from Cart";
    
    public static final String MSG_CREATED_SUCCESSFULLY = "Created Successfully";
    public static final String MSG_DEAL_DELETED = "Deal deleted";
    
    public static final String MSG_SELLER_STATUS_UPDATED = "Seller Status Updated";
    
    public static final String MSG_COUPON_APPLIED = "Coupon Applied";
    public static final String MSG_COUPON_REMOVED = "Coupon Removed";
    public static final String MSG_COUPON_CREATED = "Coupon Created";
    public static final String MSG_COUPON_DELETED = "coupon deleted successfully";
    
    public static final String MSG_HOME_CATEGORIES_CREATED = "Home Categories Created Successfully";
    public static final String MSG_CATEGORY_CREATED = "Category Created Successfully";
    
    public static final String MSG_ORDER_CREATED = "Order created successfully";
    public static final String MSG_ORDER_CANCELLED = "Order canceled successfully";
    
    public static final String MSG_STATUS_UPDATED = "Status Updated";
    
    public static final String MSG_PRODUCT_CREATED = "Product Created";
    public static final String MSG_PRODUCT_DELETED = "Product Deleted";
    public static final String MSG_PRODUCT_UPDATED = "Product Updated";
    
    public static final String MSG_REVIEW_CREATED = "Review created successfully";
    public static final String MSG_REVIEW_UPDATED = "Review updated successfully";
    public static final String MSG_REVIEW_DELETED = "Review deleted successfully";
    
    public static final String MSG_ITEM_ADDED_TO_WISHLIST = "Item added to wishlist";
    
    public static final String ERROR_CART_ITEM_NOT_FOUND = "Cart item not found";
    public static final String ERROR_CART_ITEM_ACCESS_DENIED = "You can't modify this cart item";
    
    public static final String ERROR_COUPON_NOT_VALID = "Coupon not valid";
    public static final String ERROR_COUPON_ALREADY_USED = "Coupon already used";
    public static final String ERROR_COUPON_MIN_ORDER_VALUE = "Valid for minimum order value of ";
    public static final String ERROR_COUPON_NOT_FOUND = "Coupon not found";
    public static final String ERROR_COUPON_EXPIRED_OR_INACTIVE = "Coupon is expired or inactive";
    
    public static final String ERROR_DEAL_NOT_FOUND = "Deal not found";
    public static final String ERROR_USER_OR_SELLER_NOT_FOUND = "User or seller not found with email - ";
    
    public static final String ERROR_HOME_CATEGORY_NOT_FOUND = "Home category not found";
    
    public static final String ERROR_ORDER_NOT_FOUND = "Order not found";
    public static final String ERROR_ORDER_ACCESS_DENIED = "You don't have access to this order";
    public static final String ERROR_ORDER_ITEM_NOT_FOUND = "Order item not found";
    
    public static final String ERROR_PRODUCT_NOT_FOUND = "Product not found";
    public static final String ERROR_CATEGORY_NOT_FOUND = "Category not found";
    
    public static final String ERROR_PAYMENT_ORDER_NOT_FOUND = "Payment order not found";
    public static final String ERROR_PAYMENT_LINK_NOT_FOUND = "Payment not found with provided payment link id";
    
    public static final String ERROR_REVIEW_NOT_FOUND = "Review not found";
    public static final String ERROR_REVIEW_ACCESS_DENIED = "You can't modify this review";
    public static final String ERROR_SELLER_ALREADY_EXISTS = "Seller already exists, use different email";
    public static final String ERROR_USER_ALREADY_EXISTS = "User already exists with this email, please login instead";
}
