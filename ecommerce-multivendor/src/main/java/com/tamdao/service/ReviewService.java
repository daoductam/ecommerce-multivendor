package com.tamdao.service;

import com.tamdao.dto.resquest.CreateReviewRequest;
import com.tamdao.entity.Product;
import com.tamdao.entity.Review;
import com.tamdao.entity.User;

import java.util.List;

public interface ReviewService {
    Review createReview(CreateReviewRequest request,
                        User user,
                        Product product);
    List<Review> getReviewByProductId(Long productId);
    Review updatedReview(Long reviewId, String reviewText, double rating, Long userId) throws Exception;

    void deleteReview(Long reviewId, Long userId) throws Exception;

    Review getReviewById(Long reviewId) throws Exception;

}
