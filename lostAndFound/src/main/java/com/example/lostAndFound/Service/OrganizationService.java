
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

        Organization existing = organizationRepository
                .findById(id).orElse(null);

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
