package com.tamdao.dto.resquest;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.util.List;

@Data
public class CreateProductRequest {
    @NotBlank(message = "Product title is required")
    private String title;

    @NotBlank(message = "Product description is required")
    private String description;

    @NotNull(message = "MRP price is required")
    @Min(value = 1, message = "MRP price must be greater than 0")
    private Long mrpPrice;

    @NotNull(message = "Selling price is required")
    @Min(value = 1, message = "Selling price must be greater than 0")
    private Long sellingPrice;

    private String color;
    private List<String> images;

    @NotBlank(message = "Category is required")
    private String category;
    private String category2;
    private String category3;

    private String sizes;

    @Min(value = 0, message = "Quantity cannot be negative")
    private int quantity;
}
