
package com.example.lostAndFound.Entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
public class Notification {

    @Id
    @GeneratedValue(strategy= GenerationType.IDENTITY)
    private Integer notification_id;

    @ManyToOne
    @JoinColumn(name = "user_id")
    private User userId;
    private String message;
    private String notification_type;
    private String is_read;
    private String notification_created_at;
}
