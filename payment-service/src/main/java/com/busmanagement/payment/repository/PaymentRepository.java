package com.busmanagement.payment.repository;

import com.busmanagement.payment.model.Payment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PaymentRepository extends JpaRepository<Payment, Long> {
    List<Payment> findByUserId(Long userId);
    List<Payment> findByBookingId(Long bookingId);
    List<Payment> findByStatus(Payment.PaymentStatus status);
    List<Payment> findByUserIdAndStatus(Long userId, Payment.PaymentStatus status);
}






