package com.tamdao.service.impl;

import com.tamdao.dto.resquest.CreateReviewRequest;
import com.tamdao.entity.Product;
import com.tamdao.entity.Review;
import com.tamdao.entity.User;
import com.tamdao.exception.ReviewException;
import com.tamdao.repository.ReviewRepository;
import com.tamdao.service.ReviewService;
import com.tamdao.utils.AppConstants;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class ReviewServiceImpl implements ReviewService {

    private final ReviewRepository reviewRepository;

    @Override
    public Review createReview(CreateReviewRequest request, User user, Product product) {
        Review review = new Review();
        review.setUser(user);
        review.setProduct(product);
        review.setReviewText(request.getReviewText());
        review.setRating(request.getReviewRating());
        review.setProductImages(request.getProductImages());
        review.setCreatedAt(LocalDateTime.now());

        product.getReviews().add(review);
        return reviewRepository.save(review);
    }

    @Override
    public List<Review> getReviewByProductId(Long productId) {
        return reviewRepository.findByProductId(productId);
    }

    @Override
    public Review updatedReview(Long reviewId, String reviewText, double rating, Long userId) throws ReviewException {

        Review review = getReviewById(reviewId);

        if (review.getUser().getId().equals(userId)) {
            review.setRating(rating);
            review.setReviewText(reviewText);
            return reviewRepository.save(review);
        }
        throw new ReviewException(AppConstants.ERROR_REVIEW_ACCESS_DENIED);
    }

    @Override
    public void deleteReview(Long reviewId, Long userId) throws ReviewException {
        Review review = getReviewById(reviewId);
        if (!review.getUser().getId().equals(userId)) {
            throw new ReviewException(AppConstants.ERROR_REVIEW_ACCESS_DENIED);
        }
        reviewRepository.delete(review);
    }

    @Override
    public Review getReviewById(Long reviewId) throws ReviewException {
        return reviewRepository.findById(reviewId)
                .orElseThrow(() -> new ReviewException(AppConstants.ERROR_REVIEW_NOT_FOUND));
    }
}
