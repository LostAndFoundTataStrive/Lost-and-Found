
package com.example.lostAndFound.Service;

import com.example.lostAndFound.Entity.Organization;
import com.example.lostAndFound.Repository.OrganizationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class OrganizationService {

    @Autowired
    private OrganizationRepository organizationRepository;

    public Organization insert(Organization organization) {
        return organizationRepository.save(organization);
    }

    public List<Organization> insertMany(List<Organization> organizations) {
        return organizationRepository.saveAll(organizations);
    }

    public List<Organization> fetch() {
        return organizationRepository.findAll();
    }

    public Organization fetchbyid(Integer id) {
        return organizationRepository.findById(id).orElse(null);
    }

    public Organization update(Integer id, Organization organization) {

<<<<<<< HEAD
        if (organization1 != null) {
            organization1.setOrganizationname(organization.getOrganizationname());
            organization1.setOrganizationtype(organization.getOrganizationtype());
            organization1.setOrganizationemail(organization.getOrganizationemail());
            organization1.setOrganizationaddress(organization.getOrganizationaddress());
            organization1.setOrganizationstatus(organization.getOrganizationstatus());
            organization1.setOrganizationcreatedat(organization.getOrganizationcreatedat());
            organization1.setOrganizationpassword(organization.getOrganizationpassword());
=======
        Organization existing = organizationRepository
                .findById(id).orElse(null);
>>>>>>> a9570817a8a93d646809efff4928ffc2f78a56bd

        if (existing != null) {

            existing.setOrganizationname(organization.getOrganizationname());
            existing.setOrganizationtype(organization.getOrganizationtype());
            existing.setOrganizationemail(organization.getOrganizationemail());
            existing.setOrganizationaddress(organization.getOrganizationaddress());

            return organizationRepository.save(existing);
        }

        return null;
    }

    public String delete(Integer id) {

        if (organizationRepository.existsById(id)) {
            organizationRepository.deleteById(id);
            return "Data deleted successfully";
        }

        return "Organization not found";
    }
}
