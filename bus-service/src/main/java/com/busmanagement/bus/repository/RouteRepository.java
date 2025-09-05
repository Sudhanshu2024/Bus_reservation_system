package com.busmanagement.bus.repository;

import com.busmanagement.bus.model.Route;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface RouteRepository extends JpaRepository<Route, Long> {
    List<Route> findBySource(String source);
    List<Route> findByDestination(String destination);
    List<Route> findBySourceAndDestination(String source, String destination);
    List<Route> findBySourceContainingIgnoreCaseOrDestinationContainingIgnoreCase(String source, String destination);
}






