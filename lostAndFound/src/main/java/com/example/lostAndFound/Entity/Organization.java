
package com.example.lostAndFound.Entity;

import com.fasterxml.jackson.annotation.JsonProperty;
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
<<<<<<< HEAD
=======

    @JsonProperty(access = JsonProperty.Access.WRITE_ONLY)
>>>>>>> a9570817a8a93d646809efff4928ffc2f78a56bd
    private String organizationpassword;
}
