package com.busmanagement.gateway.config;

import java.util.List;

import org.springframework.cloud.gateway.route.RouteLocator;
import org.springframework.cloud.gateway.route.builder.RouteLocatorBuilder;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.reactive.CorsWebFilter;
import org.springframework.web.cors.reactive.UrlBasedCorsConfigurationSource;

@Configuration
public class GatewayConfig {

    @Bean
    public RouteLocator customRouteLocator(RouteLocatorBuilder builder) {
        return builder.routes()
                // Auth Service Routes
                .route("auth-service", r -> r
                        .path("/api/v1/auth/**")
                        .filters(f -> f
                                .rewritePath("/api/v1/auth/(?<segment>.*)", "/api/v1/auth/${segment}")
                                .addRequestHeader("X-Response-Time", System.currentTimeMillis() + ""))
                        .uri("lb://auth-service"))
                
                // Bus Service Routes
                .route("bus-service", r -> r
                        .path("/api/v1/buses/**", "/api/v1/routes/**")
                        .filters(f -> f
                                .rewritePath("/api/v1/(?<segment>.*)", "/api/v1/${segment}")
                                .addRequestHeader("X-Response-Time", System.currentTimeMillis() + ""))
                        .uri("lb://bus-service"))
                
                // Trip Service Routes
                .route("trip-service", r -> r
                        .path("/api/v1/trips/**")
                        .filters(f -> f
                                .rewritePath("/api/v1/trips/(?<segment>.*)", "/api/v1/trips/${segment}")
                                .addRequestHeader("X-Response-Time", System.currentTimeMillis() + ""))
                        .uri("lb://trip-service"))
                
                // Booking Service Routes
                .route("booking-service", r -> r
                        .path("/api/v1/bookings/**")
                        .filters(f -> f
                                .rewritePath("/api/v1/bookings/(?<segment>.*)", "/api/v1/bookings/${segment}")
                                .addRequestHeader("X-Response-Time", System.currentTimeMillis() + ""))
                        .uri("lb://booking-service"))
                
                // Payment Service Routes
                .route("payment-service", r -> r
                        .path("/api/v1/payments/**")
                        .filters(f -> f
                                .rewritePath("/api/v1/payments/(?<segment>.*)", "/api/v1/payments/${segment}")
                                .addRequestHeader("X-Response-Time", System.currentTimeMillis() + ""))
                        .uri("lb://payment-service"))
                
                // Notification Service Routes
                .route("notification-service", r -> r
                        .path("/api/v1/notifications/**")
                        .filters(f -> f
                                .rewritePath("/api/v1/notifications/(?<segment>.*)", "/api/v1/notifications/${segment}")
                                .addRequestHeader("X-Response-Time", System.currentTimeMillis() + ""))
                        .uri("lb://notification-service"))
                
                // Report Service Routes
                .route("report-service", r -> r
                        .path("/api/v1/reports/**")
                        .filters(f -> f
                                .rewritePath("/api/v1/reports/(?<segment>.*)", "/api/v1/reports/${segment}")
                                .addRequestHeader("X-Response-Time", System.currentTimeMillis() + ""))
                        .uri("lb://report-service"))
                
                .build();
    }

    @Bean
    public CorsWebFilter corsWebFilter() {
        CorsConfiguration corsConfig = new CorsConfiguration();
        corsConfig.setAllowedOrigins(List.of("http://localhost:3000"));
        corsConfig.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"));
        corsConfig.setAllowedHeaders(List.of("*"));
        corsConfig.setExposedHeaders(List.of("*"));
        corsConfig.setAllowCredentials(true);

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", corsConfig);
        return new CorsWebFilter(source);
    }
}
