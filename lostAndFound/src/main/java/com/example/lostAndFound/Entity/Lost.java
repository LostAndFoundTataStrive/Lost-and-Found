
package com.example.lostAndFound.Entity;

import java.time.LocalDate;
import java.time.LocalDateTime;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "lost_reports")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Lost {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long lostReportId;

    private Long organizationId;
    private Long userId;
    private Long categoryId;
    private Long locationId;

    private String itemName;
    private String description;

    private LocalDate lostDate;
    private String imageUrl;

    private String status = "OPEN";

    private LocalDateTime createdAt = LocalDateTime.now();
}
