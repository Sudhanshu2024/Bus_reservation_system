package com.busmanagement.bus.service;

import com.busmanagement.bus.model.Bus;
import com.busmanagement.bus.repository.BusRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class BusService {
    
    @Autowired
    private BusRepository busRepository;
    
    public Bus createBus(Bus bus) {
        if (busRepository.existsByBusNumber(bus.getBusNumber())) {
            throw new RuntimeException("Bus with number " + bus.getBusNumber() + " already exists");
        }
        return busRepository.save(bus);
    }
    
    public List<Bus> getAllBuses() {
        return busRepository.findAll();
    }
    
    public Optional<Bus> getBusById(Long id) {
        return busRepository.findById(id);
    }
    
    public Optional<Bus> getBusByBusNumber(String busNumber) {
        return busRepository.findByBusNumber(busNumber);
    }
    
    public List<Bus> getBusesByType(Bus.BusType busType) {
        return busRepository.findByBusType(busType);
    }
    
    public List<Bus> getBusesByOperator(String operatorName) {
        return busRepository.findByOperatorName(operatorName);
    }
    
    public Bus updateBus(Long id, Bus bus) {
        if (busRepository.existsById(id)) {
            bus.setId(id);
            return busRepository.save(bus);
        }
        throw new RuntimeException("Bus not found with id: " + id);
    }
    
    public void deleteBus(Long id) {
        if (busRepository.existsById(id)) {
            busRepository.deleteById(id);
        } else {
            throw new RuntimeException("Bus not found with id: " + id);
        }
    }
}






