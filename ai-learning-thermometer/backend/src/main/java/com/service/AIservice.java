package com.example.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

@Service
public class AIService {
    @Value("${openai.api.key}")
    private String apiKey;
    
    private final RestTemplate restTemplate = new RestTemplate();
    private final ObjectMapper objectMapper = new ObjectMapper();
    
    public double analyzeAnswer(String subject, String topic, String answer) {
        String prompt = "Analyze this answer on " + topic + ": " + answer + 
                        ". Provide scores for semantic (0-100), concept (0-100), misconception (0-10), depth (0-100), clarity (0-100).";
        
        HttpHeaders headers = new HttpHeaders();
        headers.set("Authorization", "Bearer " + apiKey);
        headers.set("Content-Type", "application/json");
        
        String requestBody = "{\"model\": \"gpt-4\", \"messages\": [{\"role\": \"user\", \"content\": \"" + prompt + "\"}]}";
        HttpEntity<String> entity = new HttpEntity<>(requestBody, headers);
        
        ResponseEntity<String> response = restTemplate.exchange("https://api.openai.com/v1/chat/completions", HttpMethod.POST, entity, String.class);
        
        try {
            JsonNode json = objectMapper.readTree(response.getBody());
            String content = json.get("choices").get(0).get("message").get("content").asText();
            String[] parts = content.split(",");
            double semantic = Double.parseDouble(parts[0].split(":")[1]);
            double concept = Double.parseDouble(parts[1].split(":")[1]);
            double misconception = Double.parseDouble(parts[2].split(":")[1]);
            double depth = Double.parseDouble(parts[3].split(":")[1]);
            double clarity = Double.parseDouble(parts[4].split(":")[1]);
            
            double finalScore = (0.40 * semantic) + (0.20 * concept) + (0.15 * depth) + (0.15 * clarity) - (0.10 * misconception);
            return Math.max(0, Math.min(100, finalScore));
        } catch (Exception e) {
            return 50.0;
        }
    }
}