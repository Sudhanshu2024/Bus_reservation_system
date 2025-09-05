package com.busmanagement.trip.repository;

import com.busmanagement.trip.model.Seat;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface SeatRepository extends JpaRepository<Seat, Long> {
    List<Seat> findByTripId(Long tripId);
    List<Seat> findByTripIdAndIsBooked(Long tripId, Boolean isBooked);
    List<Seat> findByTripIdAndSeatType(Long tripId, Seat.SeatType seatType);
    boolean existsByTripIdAndSeatNumber(Long tripId, String seatNumber);
}






