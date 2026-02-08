package com.tamdao.service;

import com.tamdao.entity.Seller;
import com.tamdao.entity.SellerReport;

public interface SellerReportService {
    SellerReport getSellerReport(Seller seller);
    SellerReport updateSellerReport(SellerReport sellerReport);

}
