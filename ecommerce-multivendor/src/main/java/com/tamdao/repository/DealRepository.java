package com.tamdao.repository;

import com.tamdao.entity.Deal;
import org.springframework.data.jpa.repository.JpaRepository;

public interface DealRepository extends JpaRepository<Deal, Long> {
    Deal findByCategoryId(Long categoryId);
}
