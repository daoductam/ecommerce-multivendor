package com.tamdao.service.impl;

import com.tamdao.entity.Deal;
import com.tamdao.entity.HomeCategory;
import com.tamdao.exception.DealException;
import com.tamdao.repository.DealRepository;
import com.tamdao.repository.HomeCategoryRepository;
import com.tamdao.service.DealService;
import com.tamdao.utils.AppConstants;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class DealServiceImpl implements DealService {

    private final DealRepository dealRepository;
    private final HomeCategoryRepository homeCategoryRepository;

    @Override
    public List<Deal> getDeals() {
        return dealRepository.findAll();
    }

    @Override
    public Deal createDeal(Deal deal) {
        HomeCategory category = homeCategoryRepository.findById(deal.getCategory().getId())
                .orElse(null);

        Deal existingDeal = dealRepository.findByCategoryId(deal.getCategory().getId());

        if(existingDeal != null) {
            existingDeal.setDiscount(deal.getDiscount());
            return dealRepository.save(existingDeal);
        }

        // Directly set the category and discount before saving to avoid double save
        deal.setCategory(category);
        return dealRepository.save(deal);
    }

    @Override
    public Deal updateDeal(Deal deal, Long id) throws Exception {
        Deal existingDeal = dealRepository.findById(id).orElse(null);
        HomeCategory category = homeCategoryRepository.findById(deal.getCategory().getId())
                .orElse(null);

        if (existingDeal != null) {
            if (deal.getDiscount() != null) {
                existingDeal.setDiscount(deal.getDiscount());
            }
            if (category != null) {
                existingDeal.setCategory(category);
            }
            return dealRepository.save(existingDeal);
        }
        throw new DealException(AppConstants.ERROR_DEAL_NOT_FOUND);
    }

    @Override
    public void deleteDeal(Long id) throws Exception {
        Deal deal = dealRepository.findById(id)
                .orElseThrow(() -> new DealException(AppConstants.ERROR_DEAL_NOT_FOUND));

        dealRepository.delete(deal);
    }
}
