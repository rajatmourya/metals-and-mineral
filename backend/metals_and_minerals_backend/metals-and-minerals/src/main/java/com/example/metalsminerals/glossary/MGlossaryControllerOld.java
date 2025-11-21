//package com.example.metalsminerals.glossary;
//
//import com.example.metalsminerals.customresponse.CustomMessage;
//import com.example.metalsminerals.customresponse.CustomResponse;
//import com.mongodb.client.MongoCollection;
//import com.mongodb.client.model.Filters;
//import com.mongodb.client.model.Projections;
//import com.mongodb.client.model.TextSearchOptions;
//
//import org.bson.Document;
//import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.data.mongodb.core.MongoTemplate;
//import org.springframework.http.HttpStatus;
//import org.springframework.http.ResponseEntity;
//import org.springframework.web.bind.annotation.CrossOrigin;
//import org.springframework.web.bind.annotation.GetMapping;
//import org.springframework.web.bind.annotation.PostMapping;
//import org.springframework.web.bind.annotation.RequestBody;
//import org.springframework.web.bind.annotation.RequestMapping;
//import org.springframework.web.bind.annotation.RestController;
//
//import java.util.ArrayList;
//import java.util.Arrays;
//import java.util.Collections;
//import java.util.List;
//import java.util.Map;
//import java.util.stream.Collectors;
//
//@RestController
//@RequestMapping("/glossary")
////@CrossOrigin(origins = "http://localhost:3000")
////@CrossOrigin(origins = "http://192.168.1.140:3000")
//public class MGlossaryControllerOld {
//
//	@Autowired
//	private MongoTemplate mongoTemplate;
//
//	@GetMapping("/getAllWords")
//	public ResponseEntity<CustomResponse<String>> getAllDefinitions() {
//		try {
//			MongoCollection<Document> collection = mongoTemplate.getCollection("m_glossary");
//
//			// sort in ascending order
//			List<Document> pipeline = Arrays.asList(
//					new Document("$project", new Document("_id", 0).append("definition", 1)),
//					new Document("$sort", new Document("definition", 1)));
//
//			// Execute the aggregation pipeline
//			List<Document> results = collection.aggregate(pipeline).into(new ArrayList<>());
//
//			// Extract definitions from the documents and convert them to strings
//			List<String> definitions = results.stream().map(doc -> doc.getString("definition"))
//					.collect(Collectors.toList());
//
//			// Create a custom response object with the definitions and a message
//			CustomResponse<String> response = new CustomResponse<>();
//			if (!definitions.isEmpty()) {
//				response.setMessage(CustomMessage.MESSAGE_SUCCESS);
//				response.setData(definitions);
//				return new ResponseEntity<>(response, HttpStatus.OK);
//			} else {
//				response.setMessage(CustomMessage.MESSAGE_FAILURE);
//				response.setData(Collections.emptyList());
//				return new ResponseEntity<>(response, HttpStatus.NOT_FOUND);
//			}
//		} catch (Exception e) {
//			return new ResponseEntity<>(HttpStatus.INTERNAL_SERVER_ERROR);
//		}
//	}
//
//	@PostMapping("/getDetailsByWord")
//	public ResponseEntity<CustomResponse<Document>> getByWord(@RequestBody Map<String, String> requestBody) {
//		try {
//			String definition = requestBody.get("definition");
//			if (definition == null || definition.isEmpty()) {
//				return new ResponseEntity<>(HttpStatus.BAD_REQUEST);
//			}
//
//			MongoCollection<Document> collection = mongoTemplate.getCollection("m_glossary");
//			Document query = new Document("definition", definition);
//			Document result = collection.find(query).projection(Projections.excludeId()) // Exclude the _id field
//					.first();
//
//			CustomResponse<Document> response = new CustomResponse<>();
//			if (result != null) {
//				response.setMessage(CustomMessage.MESSAGE_SUCCESS);
//				response.setData(result); // Set the document directly
//				return new ResponseEntity<>(response, HttpStatus.OK);
//			} else {
//				response.setMessage(CustomMessage.MESSAGE_FAILURE);
//				response.setData(null); // Set data to null when not found
//				return new ResponseEntity<>(response, HttpStatus.NOT_FOUND);
//			}
//		} catch (Exception e) {
//			return new ResponseEntity<>(HttpStatus.INTERNAL_SERVER_ERROR);
//		}
//	}
//
//	@PostMapping("/getWordsByAlphabet")
//	public ResponseEntity<CustomResponse<String>> getByAlphabet(@RequestBody Map<String, String> requestBody) {
//		try {
//			String alphabet = requestBody.get("alphabet");
//			if (alphabet == null || alphabet.isEmpty()) {
//				return new ResponseEntity<>(HttpStatus.BAD_REQUEST);
//			}
//
//			MongoCollection<Document> collection = mongoTemplate.getCollection("m_glossary");
//
//			// Define the projection to include only the "definition" field
//			Document projection = new Document("definition", 1).append("_id", 0);
//
//			// Define the query to filter documents by alphabet
//			Document query = new Document("alphabet", alphabet);
//
//			// Execute the find operation with projection
//			List<Document> results = collection.find(query).projection(projection).into(new ArrayList<>());
//
//			// Extract definitions from the documents and convert them to strings
//			List<String> definitions = results.stream().map(doc -> doc.getString("definition"))
//					.collect(Collectors.toList());
//
//			// Create a custom response object with the definitions and a message
//			CustomResponse<String> response = new CustomResponse<>();
//			if (!definitions.isEmpty()) {
//				response.setMessage(CustomMessage.MESSAGE_SUCCESS);
//				response.setData(definitions);
//				return new ResponseEntity<>(response, HttpStatus.OK);
//			} else {
//				response.setMessage(CustomMessage.MESSAGE_FAILURE);
//				response.setData(Collections.emptyList());
//				return new ResponseEntity<>(response, HttpStatus.NOT_FOUND);
//			}
//		} catch (Exception e) {
//			return new ResponseEntity<>(HttpStatus.INTERNAL_SERVER_ERROR);
//		}
//	}
//
//	@PostMapping("/fullTextSearch")
//	public ResponseEntity<CustomResponse<String>> fullTextSearch(@RequestBody Map<String, String> requestBody) {
//		try {
//			String searchText = requestBody.get("searchText");
//			if (searchText == null || searchText.isEmpty()) {
//				return new ResponseEntity<>(HttpStatus.BAD_REQUEST);
//			}
//
//			// Perform text search on the "Details" field
//			List<Document> results = mongoTemplate.getCollection("m_glossary")
//					.find(Filters.text("\"" + searchText + "\"", new TextSearchOptions().caseSensitive(false)))
//					.projection(Projections.include("definition")) // Include only the "definition" field
//					.into(new ArrayList<>());
//
//			CustomResponse<String> response = new CustomResponse<>();
//			if (!results.isEmpty()) {
//				List<String> definitions = results.stream().map(doc -> doc.getString("definition"))
//						.collect(Collectors.toList());
//				response.setMessage(CustomMessage.MESSAGE_SUCCESS);
//				response.setData(definitions); // Set the list of definitions
//				return new ResponseEntity<>(response, HttpStatus.OK);
//			} else {
//				response.setMessage(CustomMessage.MESSAGE_FAILURE);
//				response.setData(Collections.emptyList()); // Set data to empty list when not found
//				return new ResponseEntity<>(response, HttpStatus.NOT_FOUND);
//			}
//		} catch (Exception e) {
//			e.printStackTrace(); // Print the stack trace for debugging
//			return new ResponseEntity<>(HttpStatus.INTERNAL_SERVER_ERROR);
//		}
//	}
//
//}
