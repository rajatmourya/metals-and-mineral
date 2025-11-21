package com.example.metalsminerals.glossary.service;

import com.example.metalsminerals.customresponse.CustomMessage;
import com.example.metalsminerals.customresponse.CustomResponse;
import com.example.metalsminerals.glossary.model.MGlossary;
import org.bson.Document;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.mongodb.client.MongoCollection;
import com.mongodb.client.model.Filters;
import com.mongodb.client.model.Projections;
import com.mongodb.client.model.TextSearchOptions;

import java.util.*;
import java.util.stream.Collectors;

@Service
public class MGlossaryService {

    @Autowired
    private MongoTemplate mongoTemplate;

    public ResponseEntity<CustomResponse<String>> getAllDefinitions() {
        try {
            MongoCollection<Document> collection = mongoTemplate.getCollection("m_glossary");

            List<Document> pipeline = Arrays.asList(
                new Document("$project", new Document("_id", 0).append("definition", 1)),
                new Document("$sort", new Document("definition", 1))
            );

            List<Document> results = collection.aggregate(pipeline).into(new ArrayList<>());
            List<String> definitions = results.stream()
                    .map(doc -> doc.getString("definition"))
                    .collect(Collectors.toList());

            CustomResponse<String> response = new CustomResponse<>();
            if (!definitions.isEmpty()) {
                response.setMessage(CustomMessage.MESSAGE_SUCCESS);
                response.setData(definitions);
                return new ResponseEntity<>(response, HttpStatus.OK);
            } else {
                response.setMessage(CustomMessage.MESSAGE_FAILURE);
                response.setData(Collections.emptyList());
                return new ResponseEntity<>(response, HttpStatus.NOT_FOUND);
            }
        } catch (Exception e) {
            return new ResponseEntity<>(HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    public ResponseEntity<CustomResponse<Document>> getByWord(Map<String, String> requestBody) {
        try {
            String definition = requestBody.get("definition");
            if (definition == null || definition.isEmpty()) {
                return new ResponseEntity<>(HttpStatus.BAD_REQUEST);
            }

            MongoCollection<Document> collection = mongoTemplate.getCollection("m_glossary");
            Document query = new Document("definition", definition);
            Document result = collection.find(query).projection(Projections.excludeId()).first();

            CustomResponse<Document> response = new CustomResponse<>();
            if (result != null) {
                response.setMessage(CustomMessage.MESSAGE_SUCCESS);
                response.setData(result);
                return new ResponseEntity<>(response, HttpStatus.OK);
            } else {
                response.setMessage(CustomMessage.MESSAGE_FAILURE);
                response.setData(null);
                return new ResponseEntity<>(response, HttpStatus.NOT_FOUND);
            }
        } catch (Exception e) {
            return new ResponseEntity<>(HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    public ResponseEntity<CustomResponse<String>> getByAlphabet(Map<String, String> requestBody) {
        try {
            String alphabet = requestBody.get("alphabet");
            if (alphabet == null || alphabet.isEmpty()) {
                return new ResponseEntity<>(HttpStatus.BAD_REQUEST);
            }

            MongoCollection<Document> collection = mongoTemplate.getCollection("m_glossary");
            Document projection = new Document("definition", 1).append("_id", 0);
            Document query = new Document("alphabet", alphabet);
            List<Document> results = collection.find(query).projection(projection).into(new ArrayList<>());

            List<String> definitions = results.stream()
                    .map(doc -> doc.getString("definition"))
                    .collect(Collectors.toList());

            CustomResponse<String> response = new CustomResponse<>();
            if (!definitions.isEmpty()) {
                response.setMessage(CustomMessage.MESSAGE_SUCCESS);
                response.setData(definitions);
                return new ResponseEntity<>(response, HttpStatus.OK);
            } else {
                response.setMessage(CustomMessage.MESSAGE_FAILURE);
                response.setData(Collections.emptyList());
                return new ResponseEntity<>(response, HttpStatus.NOT_FOUND);
            }
        } catch (Exception e) {
            return new ResponseEntity<>(HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    public ResponseEntity<CustomResponse<String>> fullTextSearch(Map<String, String> requestBody) {
        try {
            String searchText = requestBody.get("searchText");
            if (searchText == null || searchText.isEmpty()) {
                return new ResponseEntity<>(HttpStatus.BAD_REQUEST);
            }

            List<Document> results = mongoTemplate.getCollection("m_glossary")
                    .find(Filters.text("\"" + searchText + "\"", new TextSearchOptions().caseSensitive(false)))
                    .projection(Projections.include("definition"))
                    .into(new ArrayList<>());

            CustomResponse<String> response = new CustomResponse<>();
            if (!results.isEmpty()) {
                List<String> definitions = results.stream()
                        .map(doc -> doc.getString("definition"))
                        .collect(Collectors.toList());
                response.setMessage(CustomMessage.MESSAGE_SUCCESS);
                response.setData(definitions);
                return new ResponseEntity<>(response, HttpStatus.OK);
            } else {
                response.setMessage(CustomMessage.MESSAGE_FAILURE);
                response.setData(Collections.emptyList());
                return new ResponseEntity<>(response, HttpStatus.NOT_FOUND);
            }
        } catch (Exception e) {
            return new ResponseEntity<>(HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
}
