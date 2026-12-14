package com.example.lostAndFound.Service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.lostAndFound.Entity.Notification;
import com.example.lostAndFound.Repository.NotificationRepository;

@Service
public class NotificationService {
    @Autowired
    NotificationRepository notificationRepository;

    public Notification insert(Notification notification) {
        return notificationRepository.save(notification);
    }

    public List<Notification> insertMany(List<Notification> notification) {
        return notificationRepository.saveAll(notification);
    }

    public List<Notification> fetch() {
        return notificationRepository.findAll();
    }

    public Notification fetchbyid(Integer id) {
        return notificationRepository.findById(id).orElse(null);
    }

    public Notification update(Integer id, Notification notification) {
        Notification notification1=notificationRepository.findById(id).orElse(null);
        if (notification1 !=null){
            notification1.setMessage(notification.getMessage());
            notification1.setNotification_type(notification.getNotification_type());
            notification1.setIs_read(notification.getIs_read());
            notification1.setNotification_created_at(notification.getNotification_created_at());
            return notificationRepository.save(notification1);
        }
        return null;
}
    public String delete(Integer id) {
        if(notificationRepository.existsById(id)){
            notificationRepository.deleteById(id);
            return "Data deleted successfully";
        }
        return null;
    }
    }
