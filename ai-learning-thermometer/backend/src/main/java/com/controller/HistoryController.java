package com.example.controller;

import com.example.entity.History;
import com.example.repository.HistoryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/history")
public class HistoryController {
    @Autowired
    private HistoryRepository historyRepository;
    
    @PostMapping
    public History createHistory(@RequestBody History history) {
        return historyRepository.save(history);
    }
    
    @GetMapping
    public List<History> getAllHistory() {
        return historyRepository.findAll();
    }
}