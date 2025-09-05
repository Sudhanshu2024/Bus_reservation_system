package com.busmanagement.bus.service;

import com.busmanagement.bus.model.Route;
import com.busmanagement.bus.repository.RouteRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class RouteService {
    
    @Autowired
    private RouteRepository routeRepository;
    
    public Route createRoute(Route route) {
        return routeRepository.save(route);
    }
    
    public List<Route> getAllRoutes() {
        return routeRepository.findAll();
    }
    
    public Optional<Route> getRouteById(Long id) {
        return routeRepository.findById(id);
    }
    
    public List<Route> getRoutesBySource(String source) {
        return routeRepository.findBySource(source);
    }
    
    public List<Route> getRoutesByDestination(String destination) {
        return routeRepository.findByDestination(destination);
    }
    
    public List<Route> searchRoutes(String source, String destination) {
        return routeRepository.findBySourceAndDestination(source, destination);
    }
    
    public List<Route> searchRoutesByKeyword(String keyword) {
        return routeRepository.findBySourceContainingIgnoreCaseOrDestinationContainingIgnoreCase(keyword, keyword);
    }
    
    public Route updateRoute(Long id, Route route) {
        if (routeRepository.existsById(id)) {
            route.setId(id);
            return routeRepository.save(route);
        }
        throw new RuntimeException("Route not found with id: " + id);
    }
    
    public void deleteRoute(Long id) {
        if (routeRepository.existsById(id)) {
            routeRepository.deleteById(id);
        } else {
            throw new RuntimeException("Route not found with id: " + id);
        }
    }
}






