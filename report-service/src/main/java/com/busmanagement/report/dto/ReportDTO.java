package com.busmanagement.report.dto;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

public class ReportDTO {
    
    public static class SalesReport {
        private LocalDate date;
        private Long totalBookings;
        private BigDecimal totalRevenue;
        private Long totalPassengers;
        
        public SalesReport() {}
        
        public SalesReport(LocalDate date, Long totalBookings, BigDecimal totalRevenue, Long totalPassengers) {
            this.date = date;
            this.totalBookings = totalBookings;
            this.totalRevenue = totalRevenue;
            this.totalPassengers = totalPassengers;
        }
        
        // Getters and Setters
        public LocalDate getDate() { return date; }
        public void setDate(LocalDate date) { this.date = date; }
        
        public Long getTotalBookings() { return totalBookings; }
        public void setTotalBookings(Long totalBookings) { this.totalBookings = totalBookings; }
        
        public BigDecimal getTotalRevenue() { return totalRevenue; }
        public void setTotalRevenue(BigDecimal totalRevenue) { this.totalRevenue = totalRevenue; }
        
        public Long getTotalPassengers() { return totalPassengers; }
        public void setTotalPassengers(Long totalPassengers) { this.totalPassengers = totalPassengers; }
    }
    
    public static class RouteReport {
        private String source;
        private String destination;
        private Long totalTrips;
        private Long totalBookings;
        private BigDecimal totalRevenue;
        private Double averageOccupancy;
        
        public RouteReport() {}
        
        public RouteReport(String source, String destination, Long totalTrips, Long totalBookings, 
                          BigDecimal totalRevenue, Double averageOccupancy) {
            this.source = source;
            this.destination = destination;
            this.totalTrips = totalTrips;
            this.totalBookings = totalBookings;
            this.totalRevenue = totalRevenue;
            this.averageOccupancy = averageOccupancy;
        }
        
        // Getters and Setters
        public String getSource() { return source; }
        public void setSource(String source) { this.source = source; }
        
        public String getDestination() { return destination; }
        public void setDestination(String destination) { this.destination = destination; }
        
        public Long getTotalTrips() { return totalTrips; }
        public void setTotalTrips(Long totalTrips) { this.totalTrips = totalTrips; }
        
        public Long getTotalBookings() { return totalBookings; }
        public void setTotalBookings(Long totalBookings) { this.totalBookings = totalBookings; }
        
        public BigDecimal getTotalRevenue() { return totalRevenue; }
        public void setTotalRevenue(BigDecimal totalRevenue) { this.totalRevenue = totalRevenue; }
        
        public Double getAverageOccupancy() { return averageOccupancy; }
        public void setAverageOccupancy(Double averageOccupancy) { this.averageOccupancy = averageOccupancy; }
    }
    
    public static class BusReport {
        private String busNumber;
        private String operatorName;
        private Long totalTrips;
        private Long totalBookings;
        private BigDecimal totalRevenue;
        private Double averageOccupancy;
        
        public BusReport() {}
        
        public BusReport(String busNumber, String operatorName, Long totalTrips, Long totalBookings, 
                        BigDecimal totalRevenue, Double averageOccupancy) {
            this.busNumber = busNumber;
            this.operatorName = operatorName;
            this.totalTrips = totalTrips;
            this.totalBookings = totalBookings;
            this.totalRevenue = totalRevenue;
            this.averageOccupancy = averageOccupancy;
        }
        
        // Getters and Setters
        public String getBusNumber() { return busNumber; }
        public void setBusNumber(String busNumber) { this.busNumber = busNumber; }
        
        public String getOperatorName() { return operatorName; }
        public void setOperatorName(String operatorName) { this.operatorName = operatorName; }
        
        public Long getTotalTrips() { return totalTrips; }
        public void setTotalTrips(Long totalTrips) { this.totalTrips = totalTrips; }
        
        public Long getTotalBookings() { return totalBookings; }
        public void setTotalBookings(Long totalBookings) { this.totalBookings = totalBookings; }
        
        public BigDecimal getTotalRevenue() { return totalRevenue; }
        public void setTotalRevenue(BigDecimal totalRevenue) { this.totalRevenue = totalRevenue; }
        
        public Double getAverageOccupancy() { return averageOccupancy; }
        public void setAverageOccupancy(Double averageOccupancy) { this.averageOccupancy = averageOccupancy; }
    }
}






