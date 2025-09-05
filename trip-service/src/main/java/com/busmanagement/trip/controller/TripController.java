package com.busmanagement.trip.controller;

import com.busmanagement.trip.model.Trip;
import com.busmanagement.trip.service.TripService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/v1/trips")
@Tag(name = "Trip Management", description = "Trip management APIs")
@CrossOrigin(origins = "*")
public class TripController {
    
    @Autowired
    private TripService tripService;
    
    @PostMapping
    @Operation(summary = "Create a new trip", description = "Creates a new trip entry")
    public ResponseEntity<Trip> createTrip(@Valid @RequestBody Trip trip) {
        Trip createdTrip = tripService.createTrip(trip);
        return ResponseEntity.ok(createdTrip);
    }
    
    @GetMapping
    @Operation(summary = "Get all trips", description = "Retrieves all trips")
    public ResponseEntity<List<Trip>> getAllTrips() {
        List<Trip> trips = tripService.getAllTrips();
        return ResponseEntity.ok(trips);
    }
    
    @GetMapping("/{id}")
    @Operation(summary = "Get trip by ID", description = "Retrieves a trip by its ID")
    public ResponseEntity<Trip> getTripById(@PathVariable Long id) {
        return tripService.getTripById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
    
    @PutMapping("/{id}")
    @Operation(summary = "Update trip", description = "Updates an existing trip")
    public ResponseEntity<Trip> updateTrip(@PathVariable Long id, @Valid @RequestBody Trip trip) {
        Trip updatedTrip = tripService.updateTrip(id, trip);
        return ResponseEntity.ok(updatedTrip);
    }
    
    @DeleteMapping("/{id}")
    @Operation(summary = "Delete trip", description = "Deletes a trip by its ID")
    public ResponseEntity<Void> deleteTrip(@PathVariable Long id) {
        tripService.deleteTrip(id);
        return ResponseEntity.noContent().build();
    }
    
    @GetMapping("/search")
    @Operation(summary = "Search trips", description = "Search trips by source, destination and date")
    public ResponseEntity<List<Trip>> searchTrips(
            @RequestParam String source,
            @RequestParam String destination,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date) {
        List<Trip> trips = tripService.searchTrips(source, destination, date);
        return ResponseEntity.ok(trips);
    }
    
    @GetMapping("/{id}/seats")
    @Operation(summary = "Get trip seats", description = "Retrieves seat layout and availability for a trip")
    public ResponseEntity<List<com.busmanagement.trip.model.Seat>> getTripSeats(@PathVariable Long id) {
        List<com.busmanagement.trip.model.Seat> seats = tripService.getTripSeats(id);
        return ResponseEntity.ok(seats);
    }
    
    @GetMapping("/health")
    @Operation(summary = "Health check", description = "Check if the service is running")
    public ResponseEntity<String> health() {
        return ResponseEntity.ok("Trip Service is running!");
    }
}
