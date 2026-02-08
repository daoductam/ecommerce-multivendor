package com.tamdao.service.impl;

import com.tamdao.domain.USER_ROLE;
import com.tamdao.entity.User;
import com.tamdao.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class DataInitialization 
// implements CommandLineRunner 
{
    // private final UserRepository userRepository;
    // private final PasswordEncoder passwordEncoder;
    // private final com.tamdao.repository.HomeCategoryRepository homeCategoryRepository;

    // // @Override
    // public void run(String... args) throws Exception {
    //     initializeAdminUser();
    //     initializeHomeCategories();
    // }

    // private void initializeAdminUser() {
    //     String adminUsername= "tamdao1742005@gmail.com";
    //     if (userRepository.findByEmail(adminUsername)==null) {
    //         User adminUser = new User();
    //         adminUser.setPassword(passwordEncoder.encode("admin123"));
    //         adminUser.setFullName("Tâm Đức");
    //         adminUser.setEmail(adminUsername);
    //         adminUser.setRole(USER_ROLE.ROLE_ADMIN);
    //         userRepository.save(adminUser);
    //     }
    // }

    // private void initializeHomeCategories() {
    //     if (homeCategoryRepository.count() == 0) {
    //         // ELECTRIC_CATEGORIES
    //         createHomeCategory("laptop", com.tamdao.domain.HomeCategorySection.ELECTRIC_CATEGORIES, "Laptop Gaming", "https://rukminim1.flixcart.com/image/312/312/xif0q/computer/v/y/z/-original-imagtuc4g6mgcxkc.jpeg?q=70");
    //         createHomeCategory("mobile_phone", com.tamdao.domain.HomeCategorySection.ELECTRIC_CATEGORIES, "Điện thoại", "https://rukminim1.flixcart.com/image/312/312/xif0q/mobile/l/8/d/-original-imagqadpnygfnnnm.jpeg?q=70");
    //         createHomeCategory("smart_watch", com.tamdao.domain.HomeCategorySection.ELECTRIC_CATEGORIES, "Đồng hồ thông minh", "https://rukminim1.flixcart.com/image/612/612/xif0q/smartwatch/j/x/a/-original-imagn4gjczzfxh2h.jpeg?q=70");
    //         createHomeCategory("headphones", com.tamdao.domain.HomeCategorySection.ELECTRIC_CATEGORIES, "Tai nghe", "https://rukminim1.flixcart.com/image/612/612/xif0q/headphone/p/r/z/enco-buds-2-oppo-original-imagh9frfgz8dysh.jpeg?q=70");
    //         createHomeCategory("camera", com.tamdao.domain.HomeCategorySection.ELECTRIC_CATEGORIES, "Máy ảnh", "https://rukminim1.flixcart.com/image/612/612/jfbfde80/camera/n/r/n/canon-eos-eos-3000d-dslr-original-imaf3t5h9yuyc5zu.jpeg?q=70");

    //         // SHOP_BY_CATEGORIES
    //         createHomeCategory("men_clothing", com.tamdao.domain.HomeCategorySection.SHOP_BY_CATEGORIES, "Thời trang Nam", "https://rukminim1.flixcart.com/image/612/612/xif0q/shirt/i/i/s/-original-imaghg5zyfa3z8vr.jpeg?q=70");
    //         createHomeCategory("women_clothing", com.tamdao.domain.HomeCategorySection.SHOP_BY_CATEGORIES, "Thời trang Nữ", "https://rukminim1.flixcart.com/image/612/612/xif0q/kurta/j/a/r/l-kckcu-635-kck-original-imaghg2dcnzghz6h.jpeg?q=70");
    //         createHomeCategory("shoes", com.tamdao.domain.HomeCategorySection.SHOP_BY_CATEGORIES, "Giày dép", "https://rukminim1.flixcart.com/image/612/612/xif0q/shoe/m/o/h/-original-imaggcax2aa4bbp7.jpeg?q=70");
    //         createHomeCategory("home_furniture", com.tamdao.domain.HomeCategorySection.SHOP_BY_CATEGORIES, "Nội thất", "https://rukminim1.flixcart.com/image/612/612/xif0q/sofa-sectional/j/j/d/-original-imaggc5z5z5g3z5.jpeg?q=70");
    //         createHomeCategory("beauty", com.tamdao.domain.HomeCategorySection.SHOP_BY_CATEGORIES, "Làm đẹp", "https://rukminim1.flixcart.com/image/612/612/xif0q/makeup-kit/i/i/c/-original-imaggc2z2z2g2z2.jpeg?q=70");

    //         // GRID
    //         createHomeCategory("grid_1", com.tamdao.domain.HomeCategorySection.GRID, "Danh mục 1", "https://theme.hstatic.net/200000690725/1001078549/14/home_category_1_img.jpg?v=972");
    //         createHomeCategory("grid_2", com.tamdao.domain.HomeCategorySection.GRID, "Danh mục 2", "https://theme.hstatic.net/200000690725/1001078549/14/home_category_2_img.jpg?v=972");
    //         createHomeCategory("grid_3", com.tamdao.domain.HomeCategorySection.GRID, "Danh mục 3", "https://theme.hstatic.net/200000690725/1001078549/14/home_category_2_img.jpg?v=972");
    //         createHomeCategory("grid_4", com.tamdao.domain.HomeCategorySection.GRID, "Danh mục 4", "https://theme.hstatic.net/200000690725/1001078549/14/home_category_2_img.jpg?v=972");
    //         createHomeCategory("grid_5", com.tamdao.domain.HomeCategorySection.GRID, "Danh mục 5", "https://theme.hstatic.net/200000690725/1001078549/14/home_category_2_img.jpg?v=972");
    //         createHomeCategory("grid_6", com.tamdao.domain.HomeCategorySection.GRID, "Danh mục 6", "https://theme.hstatic.net/200000690725/1001078549/14/home_category_2_img.jpg?v=972");
    //     }
    // }

    // private void createHomeCategory(String categoryId, com.tamdao.domain.HomeCategorySection section, String name, String image) {
    //     com.tamdao.entity.HomeCategory category = new com.tamdao.entity.HomeCategory();
    //     category.setCategoryId(categoryId);
    //     category.setSection(section);
    //     category.setName(name);
    //     category.setImage(image);
    //     homeCategoryRepository.save(category);
    // }
}
