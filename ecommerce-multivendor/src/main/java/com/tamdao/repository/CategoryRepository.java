package com.tamdao.repository;

import com.tamdao.entity.Category;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CategoryRepository extends JpaRepository<Category, Integer> {
    Category findByCategoryId(String categoryId);
}
