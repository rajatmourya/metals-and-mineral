package com.example.metalsminerals.glossary.controller;

import com.example.metalsminerals.customresponse.CustomResponse;
import com.example.metalsminerals.glossary.service.MGlossaryService;
import org.bson.Document;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/glossary")
public class MGlossaryController {

    @Autowired
    private MGlossaryService glossaryService;

    @GetMapping("/getAllWords")
    public ResponseEntity<CustomResponse<String>> getAllDefinitions() {
        return glossaryService.getAllDefinitions();
    }

    @PostMapping("/getDetailsByWord")
    public ResponseEntity<CustomResponse<Document>> getByWord(@RequestBody Map<String, String> requestBody) {
        return glossaryService.getByWord(requestBody);
    }

    @PostMapping("/getWordsByAlphabet")
    public ResponseEntity<CustomResponse<String>> getByAlphabet(@RequestBody Map<String, String> requestBody) {
        return glossaryService.getByAlphabet(requestBody);
    }

    @PostMapping("/fullTextSearch")
    public ResponseEntity<CustomResponse<String>> fullTextSearch(@RequestBody Map<String, String> requestBody) {
        return glossaryService.fullTextSearch(requestBody);
    }
}
