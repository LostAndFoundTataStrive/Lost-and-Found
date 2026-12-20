package com.example.lostAndFound.Controller;
import com.example.lostAndFound.Entity.Notification;
import com.example.lostAndFound.Service.NotificationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins="http://localhost:5173")
@RequestMapping("/notification")
public class NotificationController {
    @Autowired
    NotificationService notificationService;
    @PostMapping("/insert")

    public Notification insert(@RequestBody Notification notification){
        return notificationService.insert(notification);
    }

    @PostMapping("/insertMany")
    public List<Notification> insertMany(@RequestBody List<Notification> notification)
    {
        return notificationService.insertMany(notification);
    }

    @GetMapping("/fetch")
    public List<Notification> fetch()
    {
        return notificationService.fetch();
    }

    @GetMapping("/fetch/{id}")
    public Notification fetchbyid(@PathVariable Integer id) {
        return notificationService.fetchbyid(id);
    }

    @PutMapping("/update/{id}")
    public Notification update(@PathVariable Integer id,@RequestBody Notification notification) {
        return notificationService.update(id,notification);
    }

    @DeleteMapping("/delete/{id}")
    public String delete(@PathVariable Integer id)
    {
        return notificationService.delete(id);
    }
}

