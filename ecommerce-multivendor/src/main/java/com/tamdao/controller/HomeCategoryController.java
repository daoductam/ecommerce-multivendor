package com.tamdao.controller;
import com.tamdao.response.ApiResponse;
import com.tamdao.utils.AppConstants;

import com.tamdao.entity.Home;
import com.tamdao.entity.HomeCategory;
import com.tamdao.service.HomeCategoryService;
import com.tamdao.service.HomeService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
public class HomeCategoryController {

    private final HomeCategoryService homeCategoryService;
    private final HomeService homeService;

    @PostMapping("/home/categories")
    public ResponseEntity<ApiResponse<Home>> createHomeCategories(
            @RequestBody List<HomeCategory> homeCategories
            ) {

        List<HomeCategory> categories = homeCategoryService.createCategories(homeCategories);
        Home home = homeService.createHomePageData(categories);
        return ResponseEntity.status(HttpStatus.CREATED).body(new ApiResponse<>(true, AppConstants.MSG_HOME_CATEGORIES_CREATED, home));
    }

    @PostMapping("/admin/home-category")
    public ResponseEntity<ApiResponse<HomeCategory>> createHomeCategory(
            @RequestBody HomeCategory homeCategory
    ) {
        HomeCategory createdCategory = homeCategoryService.createHomeCategory(homeCategory);
        return ResponseEntity.status(HttpStatus.CREATED).body(new ApiResponse<>(true, AppConstants.MSG_CATEGORY_CREATED, createdCategory));
    }

    @GetMapping("/home-page")
    public ResponseEntity<ApiResponse<Home>> getHomePageData() {
        List<HomeCategory> categories = homeCategoryService.getAllHomeCategories();
        Home home = homeService.createHomePageData(categories);
        return ResponseEntity.ok(new ApiResponse<>(true, AppConstants.MSG_SUCCESS, home));
    }

    @GetMapping("/admin/home-category")
    public ResponseEntity<ApiResponse<List<HomeCategory>>> getHomeCategory() {
        List<HomeCategory> categories = homeCategoryService.getAllHomeCategories();
        return ResponseEntity.ok(new ApiResponse<>(true, AppConstants.MSG_SUCCESS, categories));
    }

    @PatchMapping("/admin/home-category/{id}")
    public ResponseEntity<ApiResponse<HomeCategory>> updateHomeCategory(
            @PathVariable Long id,
            @RequestBody HomeCategory homeCategory
    ) throws Exception {
        HomeCategory updatedCategory = homeCategoryService.updateHomeCategory(homeCategory, id);
        return ResponseEntity.ok(new ApiResponse<>(true, AppConstants.MSG_UPDATED_SUCCESS, updatedCategory));
    }
}
