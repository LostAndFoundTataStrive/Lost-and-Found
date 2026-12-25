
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
@AllArgsConstructor
@NoArgsConstructor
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

    @JsonProperty(access = JsonProperty.Access.WRITE_ONLY)
    private String organizationpassword;
}
