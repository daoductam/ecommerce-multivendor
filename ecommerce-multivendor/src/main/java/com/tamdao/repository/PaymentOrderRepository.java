package com.tamdao.repository;

import com.tamdao.entity.PaymentOrder;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PaymentOrderRepository extends JpaRepository<PaymentOrder, Long > {

    PaymentOrder findByPaymentLinkId(String paymentId);
}
