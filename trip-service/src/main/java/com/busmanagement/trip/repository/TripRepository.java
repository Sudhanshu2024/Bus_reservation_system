package com.busmanagement.trip.repository;

import com.busmanagement.trip.model.Trip;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface TripRepository extends JpaRepository<Trip, Long> {
    List<Trip> findByBusId(Long busId);
    List<Trip> findByRouteId(Long routeId);
    
    @Query("SELECT t FROM Trip t WHERE DATE(t.departureTime) = :date")
    List<Trip> findByDepartureDate(@Param("date") LocalDate date);
    
    @Query("SELECT t FROM Trip t WHERE t.departureTime BETWEEN :startDate AND :endDate")
    List<Trip> findByDepartureTimeBetween(@Param("startDate") LocalDateTime startDate, 
                                         @Param("endDate") LocalDateTime endDate);
    
    List<Trip> findByBusIdAndDepartureTimeBetween(Long busId, LocalDateTime startDate, LocalDateTime endDate);
}






