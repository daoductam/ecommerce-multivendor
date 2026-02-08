export const translateMessage = (message: string): string => {
    const translations: { [key: string]: string } = {
        "OTP sent successfully": "Mã OTP đã được gửi thành công",
        "Login success": "Đăng nhập thành công",
        "Register success": "Đăng ký thành công",
        "Invalid OTP": "Mã OTP không hợp lệ",
        "User not found with provided email": "Không tìm thấy người dùng với email cung cấp",
        "User already exists with this email, please login instead": "Email này đã được đăng ký, vui lòng đăng nhập",
        "Seller already exists, use different email": "Người bán đã tồn tại với email này",
        "Seller not found": "Không tìm thấy người bán",
        "Signup failed": "Đăng ký thất bại",
        "Login failed": "Đăng nhập thất bại",
        "Failed to send OTP": "Không thể gửi mã OTP",
        "Item added to cart successfully": "Đã thêm vào giỏ hàng thành công",
        "Item removed from Cart": "Đã xóa khỏi giỏ hàng",
        "Created Successfully": "Tạo thành công",
        "Product Created": "Sản phẩm đã được tạo",
        "Product Deleted": "Sản phẩm đã bị xóa",
        "Product Updated": "Sản phẩm đã được cập nhật",
        "Order created successfully": "Đặt hàng thành công",
        "Order canceled successfully": "Đã hủy đơn hàng",
        "Coupon Applied": "Đã áp dụng mã giảm giá",
        "Coupon Removed": "Đã gỡ mã giảm giá",
        "Item added to wishlist": "Đã thêm vào danh sách yêu thích",

        "Seller Created": "Tạo tài khoản người bán thành công",
        "Verify Email": "Vui lòng xác thực email",
        "Login to continue": "Đăng nhập để tiếp tục",
    };

    return translations[message] || message;
};
