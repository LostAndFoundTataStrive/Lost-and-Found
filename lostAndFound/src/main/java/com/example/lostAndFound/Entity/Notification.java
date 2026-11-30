
package com.example.lostAndFound.Entity;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.JoinColumn;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
public class Notification {

    @Id
    private Integer notification_id;

    @ManyToOne
    @JoinColumn(name = "user_id")
    private User userId;

    private String message;
    private String notification_type;
    private String is_read;
    private String notification_created_at;
}
