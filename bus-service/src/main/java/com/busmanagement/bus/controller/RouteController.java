package com.busmanagement.bus.controller;

import com.busmanagement.bus.model.Route;
import com.busmanagement.bus.service.RouteService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/routes")
@Tag(name = "Route Management", description = "Route management APIs")
@CrossOrigin(origins = "*")
public class RouteController {
    
    @Autowired
    private RouteService routeService;
    
    @PostMapping
    @Operation(summary = "Create a new route", description = "Creates a new route entry")
    public ResponseEntity<Route> createRoute(@Valid @RequestBody Route route) {
        Route createdRoute = routeService.createRoute(route);
        return ResponseEntity.ok(createdRoute);
    }
    
    @GetMapping
    @Operation(summary = "Get all routes", description = "Retrieves all routes")
    public ResponseEntity<List<Route>> getAllRoutes() {
        List<Route> routes = routeService.getAllRoutes();
        return ResponseEntity.ok(routes);
    }
    
    @GetMapping("/{id}")
    @Operation(summary = "Get route by ID", description = "Retrieves a route by its ID")
    public ResponseEntity<Route> getRouteById(@PathVariable Long id) {
        return routeService.getRouteById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
    
    @PutMapping("/{id}")
    @Operation(summary = "Update route", description = "Updates an existing route")
    public ResponseEntity<Route> updateRoute(@PathVariable Long id, @Valid @RequestBody Route route) {
        Route updatedRoute = routeService.updateRoute(id, route);
        return ResponseEntity.ok(updatedRoute);
    }
    
    @DeleteMapping("/{id}")
    @Operation(summary = "Delete route", description = "Deletes a route by its ID")
    public ResponseEntity<Void> deleteRoute(@PathVariable Long id) {
        routeService.deleteRoute(id);
        return ResponseEntity.noContent().build();
    }
    
    @GetMapping("/search")
    @Operation(summary = "Search routes", description = "Search routes by source and destination")
    public ResponseEntity<List<Route>> searchRoutes(
            @RequestParam String source,
            @RequestParam String destination) {
        List<Route> routes = routeService.searchRoutes(source, destination);
        return ResponseEntity.ok(routes);
    }
}
