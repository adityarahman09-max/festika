package com.example.controller;

import com.example.entity.Answer;
import com.example.repository.AnswerRepository;
import com.example.service.AIService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api")
public class AnswerController {
    @Autowired
    private AIService aiService;
    
    @Autowired
    private AnswerRepository answerRepository;
    
    @PostMapping("/analyze")
    public Map<String, Object> analyzeAnswer(@RequestBody Map<String, String> request) {
        String subject = request.get("subject");
        String topic = request.get("topic");
        String answer = request.get("answer");
        
        double finalScore = aiService.analyzeAnswer(subject, topic, answer);
        
        Answer answerEntity = new Answer();
        answerEntity.setSubject(subject);
        answerEntity.setTopic(topic);
        answerEntity.setAnswerText(answer);
        answerEntity.setFinalScore(finalScore);
        answerRepository.save(answerEntity);
        
        return Map.of(
            "finalScore", finalScore,
            "recommendations", "Gunakan contoh visual jika skor rendah"
        );
        
        @PostMapping("/quiz")
public Map<String, Object> analyzeQuiz(@RequestBody Map<String, Object> request) {
    // Logika analisis soal (sederhana: hitung skor berdasarkan jawaban)
    List<Integer> answers = (List<Integer>) request.get("answers");
    int score = answers.stream().mapToInt(Integer::intValue).sum() * 10; // Contoh
    return Map.of("finalScore", Math.min(100, score));
}
    }
}