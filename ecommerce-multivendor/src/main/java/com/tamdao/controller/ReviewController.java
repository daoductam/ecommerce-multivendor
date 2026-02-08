package com.tamdao.controller;

import com.tamdao.response.ApiResponse;
import com.tamdao.utils.AppConstants;
import com.tamdao.dto.resquest.CreateReviewRequest;
import com.tamdao.entity.Product;
import com.tamdao.entity.Review;
import com.tamdao.entity.User;
import com.tamdao.service.ProductService;
import com.tamdao.service.ReviewService;
import com.tamdao.service.UserService;
import lombok.RequiredArgsConstructor;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/review")
public class ReviewController {

    private final ReviewService reviewService;
    private  final UserService userService;
    private  final ProductService productService;

    @GetMapping("/products/{productId}/reviews")
    public ResponseEntity<ApiResponse<List<Review>>> getReviewsByProductId(
            @PathVariable Long productId
    ) {
        List<Review> reviews = reviewService.getReviewByProductId(productId);
        return ResponseEntity.ok(new ApiResponse<>(true, AppConstants.MSG_SUCCESS, reviews));
    }

    @PostMapping("/products/{productId}/reviews")
    public ResponseEntity<ApiResponse<Review>> writeReview(
            @RequestBody @Valid CreateReviewRequest request,
            @PathVariable Long productId,
            @RequestHeader("Authorization") String jwt
            ) throws Exception {

        User user = userService.findUserByJwtToken(jwt);
        Product product = productService.findProductById(productId);

        Review review = reviewService.createReview(
                request, user, product
        );


        
        return ResponseEntity.ok(new ApiResponse<>(true, AppConstants.MSG_REVIEW_CREATED, review));
    }

    @PatchMapping("/reviews/{reviewId}")
    public ResponseEntity<ApiResponse<Review>> updateReview(
            @RequestBody @Valid CreateReviewRequest request,
            @PathVariable Long reviewId,
            @RequestHeader("Authorization") String jwt
    ) throws Exception {

        User user = userService.findUserByJwtToken(jwt);

        Review review = reviewService.updatedReview(
                reviewId,
                request.getReviewText(),
                request.getReviewRating(),
                user.getId()
        );



        return ResponseEntity.ok(new ApiResponse<>(true, AppConstants.MSG_REVIEW_UPDATED, review));
    }

    @DeleteMapping("/reviews/{reviewId}")
    public ResponseEntity<ApiResponse<Void>> deleteReview(
            @PathVariable Long reviewId,
            @RequestHeader("Authorization") String jwt
    ) throws Exception {

        User user = userService.findUserByJwtToken(jwt);

        reviewService.deleteReview(reviewId, user.getId());



        return ResponseEntity.ok(new ApiResponse<>(true, AppConstants.MSG_REVIEW_DELETED));
    }
}
