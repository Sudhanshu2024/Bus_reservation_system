package com.busmanagement.report.controller;

import com.busmanagement.report.dto.ReportDTO;
import com.busmanagement.report.service.ReportService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/v1/reports")
@Tag(name = "Report Management", description = "Report and analytics APIs")
@CrossOrigin(origins = "*")
public class ReportController {
    
    @Autowired
    private ReportService reportService;
    
    @GetMapping("/sales")
    @Operation(summary = "Generate sales report", description = "Generates sales report for a date range")
    public ResponseEntity<List<ReportDTO.SalesReport>> generateSalesReport(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate startDate,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate endDate) {
        List<ReportDTO.SalesReport> reports = reportService.generateSalesReport(startDate, endDate);
        return ResponseEntity.ok(reports);
    }
    
    @GetMapping("/sales/daily/{date}")
    @Operation(summary = "Generate daily sales report", description = "Generates sales report for a specific date")
    public ResponseEntity<ReportDTO.SalesReport> generateDailySalesReport(
            @PathVariable @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date) {
        ReportDTO.SalesReport report = reportService.generateDailySalesReport(date);
        return ResponseEntity.ok(report);
    }
    
    @GetMapping("/sales/monthly/{year}/{month}")
    @Operation(summary = "Generate monthly sales report", description = "Generates sales report for a specific month")
    public ResponseEntity<ReportDTO.SalesReport> generateMonthlySalesReport(
            @PathVariable int year, @PathVariable int month) {
        ReportDTO.SalesReport report = reportService.generateMonthlySalesReport(year, month);
        return ResponseEntity.ok(report);
    }
    
    @GetMapping("/sales/yearly/{year}")
    @Operation(summary = "Generate yearly sales report", description = "Generates sales report for a specific year")
    public ResponseEntity<ReportDTO.SalesReport> generateYearlySalesReport(@PathVariable int year) {
        ReportDTO.SalesReport report = reportService.generateYearlySalesReport(year);
        return ResponseEntity.ok(report);
    }
    
    @GetMapping("/routes")
    @Operation(summary = "Generate route report", description = "Generates performance report for all routes")
    public ResponseEntity<List<ReportDTO.RouteReport>> generateRouteReport() {
        List<ReportDTO.RouteReport> reports = reportService.generateRouteReport();
        return ResponseEntity.ok(reports);
    }
    
    @GetMapping("/buses")
    @Operation(summary = "Generate bus report", description = "Generates performance report for all buses")
    public ResponseEntity<List<ReportDTO.BusReport>> generateBusReport() {
        List<ReportDTO.BusReport> reports = reportService.generateBusReport();
        return ResponseEntity.ok(reports);
    }
    
    @GetMapping("/health")
    @Operation(summary = "Health check", description = "Check if the service is running")
    public ResponseEntity<String> health() {
        return ResponseEntity.ok("Report Service is running!");
    }
}






