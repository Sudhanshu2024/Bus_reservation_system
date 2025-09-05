package com.busmanagement.trip.service;

import com.busmanagement.trip.model.Seat;
import com.busmanagement.trip.model.Trip;
import com.busmanagement.trip.repository.SeatRepository;
import com.busmanagement.trip.repository.TripRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class TripService {
    
    @Autowired
    private TripRepository tripRepository;
    
    @Autowired
    private SeatRepository seatRepository;
    
    public Trip createTrip(Trip trip) {
        return tripRepository.save(trip);
    }
    
    public List<Trip> getAllTrips() {
        return tripRepository.findAll();
    }
    
    public Optional<Trip> getTripById(Long id) {
        return tripRepository.findById(id);
    }
    
    public List<Trip> getTripsByBusId(Long busId) {
        return tripRepository.findByBusId(busId);
    }
    
    public List<Trip> getTripsByRouteId(Long routeId) {
        return tripRepository.findByRouteId(routeId);
    }
    
    public List<Trip> getTripsByDepartureDate(LocalDate date) {
        return tripRepository.findByDepartureDate(date);
    }
    
    public List<Trip> getTripsByDateRange(LocalDateTime startDate, LocalDateTime endDate) {
        return tripRepository.findByDepartureTimeBetween(startDate, endDate);
    }
    
    public List<Trip> searchTrips(String source, String destination, LocalDate date) {
        // In real implementation, this would join with route table
        // For demo, returning trips for the given date
        return tripRepository.findByDepartureDate(date);
    }
    
    public Trip updateTrip(Long id, Trip trip) {
        if (tripRepository.existsById(id)) {
            trip.setId(id);
            return tripRepository.save(trip);
        }
        throw new RuntimeException("Trip not found with id: " + id);
    }
    
    public void deleteTrip(Long id) {
        if (tripRepository.existsById(id)) {
            tripRepository.deleteById(id);
        } else {
            throw new RuntimeException("Trip not found with id: " + id);
        }
    }
    
    public List<Seat> getTripSeats(Long tripId) {
        return seatRepository.findByTripId(tripId);
    }
    
    public List<Seat> getAvailableSeats(Long tripId) {
        return seatRepository.findByTripIdAndIsBooked(tripId, false);
    }
    
    public Seat createSeat(Seat seat) {
        if (seatRepository.existsByTripIdAndSeatNumber(seat.getTripId(), seat.getSeatNumber())) {
            throw new RuntimeException("Seat " + seat.getSeatNumber() + " already exists for trip " + seat.getTripId());
        }
        return seatRepository.save(seat);
    }
    
    public Seat updateSeatStatus(Long seatId, Boolean isBooked) {
        Optional<Seat> optionalSeat = seatRepository.findById(seatId);
        if (optionalSeat.isPresent()) {
            Seat seat = optionalSeat.get();
            seat.setIsBooked(isBooked);
            return seatRepository.save(seat);
        }
        throw new RuntimeException("Seat not found with id: " + seatId);
    }
}






