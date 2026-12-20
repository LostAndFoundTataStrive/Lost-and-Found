package com.example.lostAndFound.Controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.lostAndFound.Entity.FoundReports;
import com.example.lostAndFound.Service.FoundReportsService;

@RestController
@CrossOrigin(origins="http://localhost:5173")
@RequestMapping("/foundReports")
public class FoundReportController {

    @Autowired
    FoundReportsService foundService;

    @PostMapping("/insert")
    public FoundReports insert(@RequestBody FoundReports foundReports) {
        return foundService.insert(foundReports);
    }

    @PostMapping("/insertMany")
    public List<FoundReports> insertAll(@RequestBody List<FoundReports> foundReports) {
        return foundService.insertMany(foundReports);
    }

    @GetMapping("/fetch")
    public List<FoundReports> fetch() {
        return foundService.fetch();
    }

    @GetMapping("/fetch/{id}")
    public FoundReports fetchbyid(@PathVariable Long id) {
        return foundService.fetchbyid(id);
    }

    @PutMapping("/update/{id}")
    public FoundReports update(@PathVariable Long id,
            @RequestBody FoundReports foundReports) {
        return foundService.update(id, foundReports);
    }

    @DeleteMapping("/delete/{id}")
    public String delete(@PathVariable Long id) {
        return foundService.delete(id);
    }
}
