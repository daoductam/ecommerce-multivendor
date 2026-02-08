package com.tamdao.controller;

import com.tamdao.response.ApiResponse;
import com.tamdao.entity.Deal;
import com.tamdao.service.DealService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.tamdao.utils.AppConstants;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/admin/deals")
public class DealController {
    private final DealService dealService;


    @GetMapping
    public ResponseEntity<ApiResponse<List<Deal>>> getDeal(
//            @RequestBody Deal deals
    ) {
        List<Deal> createdDeal = dealService.getDeals();
        return ResponseEntity.ok(new ApiResponse<>(true, AppConstants.MSG_SUCCESS, createdDeal));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<Deal>> createDeal(
            @RequestBody Deal deals
    ) {
        Deal createdDeal = dealService.createDeal(deals);
        return ResponseEntity.status(HttpStatus.CREATED).body(new ApiResponse<>(true, AppConstants.MSG_CREATED_SUCCESSFULLY, createdDeal));
    }

    @PatchMapping("/{id}")
    public ResponseEntity<ApiResponse<Deal>> updateDeal(
            @PathVariable Long id,
            @RequestBody Deal deal
    ) throws Exception {
        Deal updatedDeal = dealService.updateDeal(deal, id);
        return ResponseEntity.ok(new ApiResponse<>(true, AppConstants.MSG_UPDATED_SUCCESS, updatedDeal));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteDeals(
            @PathVariable Long id
    ) throws Exception {
        dealService.deleteDeal(id);

        return ResponseEntity.ok(new ApiResponse<>(true, AppConstants.MSG_DEAL_DELETED));
    }
}
