package com.busmanagement.notification.service;

import com.busmanagement.notification.model.Notification;
import com.busmanagement.notification.repository.NotificationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class NotificationService {
    
    @Autowired
    private NotificationRepository notificationRepository;
    
    @Autowired
    private JavaMailSender emailSender;
    
    public Notification sendNotification(Notification notification) {
        try {
            switch (notification.getNotificationType()) {
                case EMAIL:
                    sendEmail(notification);
                    break;
                case SMS:
                    sendSMS(notification);
                    break;
                case PUSH:
                    sendPushNotification(notification);
                    break;
            }
            
            notification.setStatus(Notification.NotificationStatus.SENT);
            notification.setSentAt(LocalDateTime.now());
        } catch (Exception e) {
            notification.setStatus(Notification.NotificationStatus.FAILED);
        }
        
        return notificationRepository.save(notification);
    }
    
    private void sendEmail(Notification notification) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(notification.getRecipient());
        message.setSubject(notification.getSubject());
        message.setText(notification.getMessage());
        emailSender.send(message);
    }
    
    private void sendSMS(Notification notification) {
        // Simulate SMS sending
        // In real implementation, integrate with SMS gateway
        System.out.println("SMS sent to " + notification.getRecipient() + ": " + notification.getMessage());
    }
    
    private void sendPushNotification(Notification notification) {
        // Simulate push notification
        // In real implementation, integrate with push notification service
        System.out.println("Push notification sent to " + notification.getRecipient() + ": " + notification.getMessage());
    }
    
    public List<Notification> getAllNotifications() {
        return notificationRepository.findAll();
    }
    
    public Optional<Notification> getNotificationById(Long id) {
        return notificationRepository.findById(id);
    }
    
    public List<Notification> getNotificationsByUserId(Long userId) {
        return notificationRepository.findByUserId(userId);
    }
    
    public List<Notification> getNotificationsByType(Notification.NotificationType type) {
        return notificationRepository.findByNotificationType(type);
    }
    
    public List<Notification> getNotificationsByStatus(Notification.NotificationStatus status) {
        return notificationRepository.findByStatus(status);
    }
    
    public Notification updateNotification(Long id, Notification notification) {
        if (notificationRepository.existsById(id)) {
            notification.setId(id);
            return notificationRepository.save(notification);
        }
        throw new RuntimeException("Notification not found with id: " + id);
    }
    
    public void deleteNotification(Long id) {
        if (notificationRepository.existsById(id)) {
            notificationRepository.deleteById(id);
        } else {
            throw new RuntimeException("Notification not found with id: " + id);
        }
    }
    
    public Notification resendNotification(Long id) {
        Optional<Notification> optionalNotification = notificationRepository.findById(id);
        if (optionalNotification.isPresent()) {
            Notification notification = optionalNotification.get();
            return sendNotification(notification);
        }
        throw new RuntimeException("Notification not found with id: " + id);
    }
}






