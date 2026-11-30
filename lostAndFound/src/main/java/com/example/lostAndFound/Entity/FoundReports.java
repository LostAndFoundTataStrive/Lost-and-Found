package com.example.lostAndFound.Entity;
import java.time.LocalDate;
import java.time.LocalDateTime;
import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;



@Entity
@Table(name = "found_reports")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class FoundReports {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long foundReportId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "organization_id", nullable = false)
    private Organization organization;


    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;


    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "category_id", nullable = false)
    private Categories category;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "location_id", nullable = false)
    private Location location;



    private String itemName;
    private String description;

    private LocalDate foundDate;
    private String imageUrl;

    private String status = "AVAILABLE";

    private LocalDateTime createdAt = LocalDateTime.now();
}