package com.busmanagement.bus.repository;

import com.busmanagement.bus.model.Bus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface BusRepository extends JpaRepository<Bus, Long> {
    Optional<Bus> findByBusNumber(String busNumber);
    List<Bus> findByBusType(Bus.BusType busType);
    List<Bus> findByOperatorName(String operatorName);
    boolean existsByBusNumber(String busNumber);
}






