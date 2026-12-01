
package com.example.lostAndFound.Entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
public class Claims {

    @Id
    private Integer claimid;

    @ManyToOne
    @JoinColumn(name = "user_id")
    private User userId;

    private String verification_details;
    private String claims_status;
    private String reviewed_by;
    private String claims_created_at;
    private String reviewed_at;
    @ManyToOne
    @JoinColumn(name = "found_id")
    private FoundReports foundReportId;
    @ManyToOne
    @JoinColumn(name = "lost_id")
    private Lost lostReportId;
}
