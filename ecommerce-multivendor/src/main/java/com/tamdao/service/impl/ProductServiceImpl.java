package com.tamdao.service.impl;

import com.tamdao.dto.resquest.CreateProductRequest;
import com.tamdao.entity.Category;
import com.tamdao.entity.Product;
import com.tamdao.entity.Seller;
import com.tamdao.exception.ProductException;
import com.tamdao.repository.CategoryRepository;
import com.tamdao.repository.ProductRepository;
import com.tamdao.service.ProductService;
import com.tamdao.utils.AppConstants;
import com.tamdao.utils.CalculationUtil;
import jakarta.persistence.criteria.Join;
import jakarta.persistence.criteria.Predicate;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class ProductServiceImpl implements ProductService {

    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;

    private Category getCategory(String cat1, String cat2, String cat3) {
        Category category1 = categoryRepository.findByCategoryId(cat1);
        if (category1 == null) {
            Category category = new Category();
            category.setCategoryId(cat1);
            category.setLevel(1);
            category1 = categoryRepository.save(category);
        }

        Category category2 = categoryRepository.findByCategoryId(cat2);
        if (category2 == null) {
            Category category = new Category();
            category.setCategoryId(cat2);
            category.setLevel(2);
            category.setParentCategory(category1);
            category2 = categoryRepository.save(category);
        }

        Category category3 = categoryRepository.findByCategoryId(cat3);
        if (category3 == null) {
            Category category = new Category();
            category.setCategoryId(cat3);
            category.setLevel(3);
            category.setParentCategory(category2);
            category3 = categoryRepository.save(category);
        }
        return category3;
    }

    @Override
    public Product createProduct(CreateProductRequest request, Seller seller) {

        Category category3 = getCategory(request.getCategory(), request.getCategory2(), request.getCategory3());

        int discountPercentage = CalculationUtil.calculateDiscountPercentage(request.getMrpPrice(), request.getSellingPrice());

        Product product = new Product();
        product.setSeller(seller);
        product.setCategory(category3);
        product.setDescription(request.getDescription());
        product.setCreatedAt(LocalDateTime.now());
        product.setTitle(request.getTitle());
        product.setColor(request.getColor());
        product.setSellingPrice(request.getSellingPrice());
        product.setImages(request.getImages());
        product.setMrpPrice(request.getMrpPrice());
        product.setSizes(request.getSizes());
        product.setQuantity(request.getQuantity());
        product.setDiscountPercent(discountPercentage);

        return productRepository.save(product);
    }

    @Override
    public void deleteProduct(Long productId, Long sellerId) throws ProductException {
        Product product = findProductById(productId);
        if (!product.getSeller().getId().equals(sellerId)) {
            throw new ProductException(AppConstants.ERROR_PRODUCT_ACCESS_DENIED);
        }
        productRepository.delete(product);
    }

    @Override
    public Product updateproduct(Long productId, Product product, Long sellerId) throws ProductException {
        Product existingProduct = findProductById(productId);
        if (!existingProduct.getSeller().getId().equals(sellerId)) {
            throw new ProductException(AppConstants.ERROR_PRODUCT_ACCESS_DENIED);
        }

        existingProduct.setTitle(product.getTitle());
        existingProduct.setDescription(product.getDescription());
        existingProduct.setMrpPrice(product.getMrpPrice());
        existingProduct.setSellingPrice(product.getSellingPrice());
        existingProduct.setQuantity(product.getQuantity());
        existingProduct.setColor(product.getColor());
        existingProduct.setImages(product.getImages());
        existingProduct.setSizes(product.getSizes());

        // Xử lý danh mục từ cấu trúc lồng nhau (Cấp 3 -> Cấp 2 -> Cấp 1)
        if (product.getCategory() != null && product.getCategory().getCategoryId() != null) {
            String cat3 = product.getCategory().getCategoryId();
            String cat2 = null;
            String cat1 = null;

            if (product.getCategory().getParentCategory() != null) {
                cat2 = product.getCategory().getParentCategory().getCategoryId();
                if (product.getCategory().getParentCategory().getParentCategory() != null) {
                    cat1 = product.getCategory().getParentCategory().getParentCategory().getCategoryId();
                }
            }

            // Nếu gửi đủ 3 cấp, tiến hành tìm hoặc tạo mới
            if (cat1 != null && cat2 != null && cat3 != null) {
                Category category = getCategory(cat1, cat2, cat3);
                existingProduct.setCategory(category);
            } else {
                // Nếu chỉ gửi cấp 3, cố gắng tìm cái có sẵn
                Category category = categoryRepository.findByCategoryId(cat3);
                if (category != null) {
                    existingProduct.setCategory(category);
                }
            }
        }

        int discountPercentage = CalculationUtil.calculateDiscountPercentage(product.getMrpPrice(), product.getSellingPrice());
        existingProduct.setDiscountPercent(discountPercentage);

        return productRepository.save(existingProduct);
    }


    @Override
    public Product findProductById(Long productId) throws ProductException {
        return productRepository.findById(productId)
                .orElseThrow(() -> new ProductException(AppConstants.ERROR_PRODUCT_NOT_FOUND));
    }

    @Override
    public Page<Product> searchProducts(String query, Integer pageNumber) {
        Pageable pageable = PageRequest.of(pageNumber != null ? pageNumber : 0, 10);
        return productRepository.searchProduct(query, pageable);
    }

    @Override
    public Page<Product> getAllProducts(String category, String brand, String colors, String sizes, Long minPrice, Long maxPrice, Integer minDiscount, String sort, String stock, Integer pageNumber) {
        Specification<Product> spec = ((root, query, criteriaBuilder) -> {
            List<Predicate> predicates = new ArrayList<>();

            if (category != null) {
                Join<Product, Category> categoryJoin = root.join("category");
                predicates.add(criteriaBuilder.equal(categoryJoin.get("categoryId"), category));

            }

            if (colors != null && !colors.isEmpty()) {
                predicates.add(criteriaBuilder.equal(root.get("color"), colors));
            }

            if (sizes != null && !sizes.isEmpty()) {
                predicates.add(criteriaBuilder.equal(root.get("sizes"), sizes));
            }

            if (minPrice != null) {
                predicates.add(criteriaBuilder.greaterThanOrEqualTo(root.get("sellingPrice"),
                        minPrice));
            }

            if (maxPrice != null) {
                predicates.add(criteriaBuilder.lessThanOrEqualTo(root.get("sellingPrice"),
                        maxPrice));
            }

            if (minDiscount != null) {
                predicates.add(criteriaBuilder.greaterThanOrEqualTo(root.get("discountPercent"),
                        minDiscount));
            }

            if (stock != null) {
                boolean inStock = stock.equalsIgnoreCase("in_stock");
                predicates.add(criteriaBuilder.equal(root.get("inStock"), inStock));
            }

            return criteriaBuilder.and(predicates.toArray(new Predicate[0]));
        });

        Pageable pageable;
        if (sort != null && !sort.isEmpty()) {
            pageable = switch (sort) {
                case "price_low" -> PageRequest.of(pageNumber != null ? pageNumber : 0, 10,
                        Sort.by("sellingPrice").ascending());
                case "price_high" -> PageRequest.of(pageNumber != null ? pageNumber : 0, 10,
                        Sort.by("sellingPrice").descending());
                default -> PageRequest.of(pageNumber != null ? pageNumber : 0, 10,
                        Sort.unsorted());
            };
        } else {
            pageable = PageRequest.of(pageNumber != null ? pageNumber : 0, 10, Sort.unsorted());
        }

        return productRepository.findAll(spec, pageable);
    }


    @Override
    public Page<Product> getProductBySellerId(Long sellerId, Integer pageNumber) {
        Pageable pageable = PageRequest.of(pageNumber != null ? pageNumber : 0, 10);
        return productRepository.findBySellerId(sellerId, pageable);
    }

    @Override
    public Product updateProductStock(Long productId, Long sellerId) throws ProductException {
        Product product = findProductById(productId);
        if (!product.getSeller().getId().equals(sellerId)) {
            throw new ProductException(AppConstants.ERROR_PRODUCT_ACCESS_DENIED);
        }
        boolean currentStock = product.getInStock() != null && product.getInStock();
        product.setInStock(!currentStock);
        return productRepository.save(product);
    }

}
