
package com.example.lostAndFound.Entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor

public class Organization {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer organizationid;

    private String organizationname;
    private String organizationtype;
    private String organizationemail;
    private String organizationaddress;
    private String organizationstatus;
    private String organizationcreatedat;
    private String organizationpassword;
}
