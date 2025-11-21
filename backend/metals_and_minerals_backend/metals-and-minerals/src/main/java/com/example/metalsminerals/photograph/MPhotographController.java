package com.example.metalsminerals.photograph;

import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.bson.Document;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.metalsminerals.customresponse.CustomMessage;
import com.example.metalsminerals.customresponse.CustomResponse;
import com.mongodb.client.MongoCollection;
import com.mongodb.client.model.Filters;
//localhost
@RestController
@RequestMapping("/photograph")
//@CrossOrigin(origins = "http://localhost:3000")
//@CrossOrigin(origins = "http://localhost:3000")
public class MPhotographController {

	@Autowired
	private MongoTemplate mongoTemplate;

	@GetMapping("/getAllDrugNames")
	public ResponseEntity<CustomResponse<List<Map<String, String>>>> getAllDrugNames() {
		try {
			MongoCollection<Document> collection = mongoTemplate.getCollection("m_drugs_info");

			// Perform a find operation to get all documents with non-null "Drug_Name"
			List<Document> documents = collection.find(Filters.ne("Drug_Name", null)).into(new ArrayList<>());

			// Extract drug names and English names from the documents
			List<Map<String, String>> drugInfoList = new ArrayList<>();
			for (Document doc : documents) {
				String drugName = doc.getString("Drug_Name");
				String photo = doc.getString("Photo");
				if (drugName != null && photo != null) {
					Map<String, String> drugInfo = new HashMap<>();
					drugInfo.put("Drug_Name", drugName);
					drugInfo.put("Photo", "http://localhost:8081/images/" + photo); // prepend base URL
					drugInfoList.add(drugInfo);
				}
			}

			// Sort drugInfoList based on "Drug_Name" field
			drugInfoList.sort(Comparator.comparing(m -> m.get("Drug_Name")));

			// Create a custom response object with the sorted drug names and a message
			CustomResponse<List<Map<String, String>>> response = new CustomResponse<>();
			if (!drugInfoList.isEmpty()) {
				response.setMessage(CustomMessage.MESSAGE_SUCCESS);
				response.setData(drugInfoList);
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

	@GetMapping("/getAllYantraNames")
	public ResponseEntity<CustomResponse<List<Map<String, String>>>> getAllYantraNames() {
		try {
			MongoCollection<Document> collection = mongoTemplate.getCollection("m_yantras_info");

			// Perform a find operation to get all documents with non-null "Drug_Name"
			List<Document> documents = collection.find(Filters.ne("Yantra_Name", null)).into(new ArrayList<>());

			// Extract drug names and English names from the documents
			List<Map<String, String>> drugInfoList = new ArrayList<>();
			for (Document doc : documents) {
				String drugName = doc.getString("Yantra_Name");
				String photo = doc.getString("Photo");
				if (drugName != null && photo != null) {
					Map<String, String> drugInfo = new HashMap<>();
					drugInfo.put("Drug_Name", drugName);
					drugInfo.put("Photo", "http://localhost:8081/images/" + photo); // prepend base URL
					drugInfoList.add(drugInfo);
				}
			}

			// Sort drugInfoList based on "Drug_Name" field
			drugInfoList.sort(Comparator.comparing(m -> m.get("Drug_Name")));

			// Create a custom response object with the sorted drug names and a message
			CustomResponse<List<Map<String, String>>> response = new CustomResponse<>();
			if (!drugInfoList.isEmpty()) {
				response.setMessage(CustomMessage.MESSAGE_SUCCESS);
				response.setData(drugInfoList);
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

	@GetMapping("/getAllPutasNames")
	public ResponseEntity<CustomResponse<List<Map<String, String>>>> getAllPutasNames() {
		try {
			MongoCollection<Document> collection = mongoTemplate.getCollection("m_yantras_info");

			// Perform a find operation to get all documents with non-null "Drug_Name"
			List<Document> documents = collection.find(Filters.ne("Puta_Name", null)).into(new ArrayList<>());

			// Extract drug names and English names from the documents
			List<Map<String, String>> drugInfoList = new ArrayList<>();
			for (Document doc : documents) {
				String drugName = doc.getString("Puta_Name");
				String photo = doc.getString("Photo");
				if (drugName != null && photo != null) {
					Map<String, String> drugInfo = new HashMap<>();
					drugInfo.put("Drug_Name", drugName);
					drugInfo.put("Photo", "http://localhost:8081/images/" + photo); // prepend base URL
					drugInfoList.add(drugInfo);
				}
			}

			// Sort drugInfoList based on "Drug_Name" field
			drugInfoList.sort(Comparator.comparing(m -> m.get("Drug_Name")));

			// Create a custom response object with the sorted drug names and a message
			CustomResponse<List<Map<String, String>>> response = new CustomResponse<>();
			if (!drugInfoList.isEmpty()) {
				response.setMessage(CustomMessage.MESSAGE_SUCCESS);
				response.setData(drugInfoList);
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
	
	@GetMapping("/getAllKoshthisNames")
	public ResponseEntity<CustomResponse<List<Map<String, String>>>> getAllKoshthisNames() {
		try {
			MongoCollection<Document> collection = mongoTemplate.getCollection("m_koshthis_info");

			// Perform a find operation to get all documents with non-null "Drug_Name"
			List<Document> documents = collection.find(Filters.ne("Koshthi_Name", null)).into(new ArrayList<>());

			// Extract drug names and English names from the documents
			List<Map<String, String>> drugInfoList = new ArrayList<>();
			for (Document doc : documents) {
				String drugName = doc.getString("Koshthi_Name");
				String photo = doc.getString("Photo");
				if (drugName != null && photo != null) {
					Map<String, String> drugInfo = new HashMap<>();
					drugInfo.put("Drug_Name", drugName);
					drugInfo.put("Photo", "http://localhost:8081/images/" + photo); // prepend base URL
					drugInfoList.add(drugInfo);
				}
			}

			// Sort drugInfoList based on "Drug_Name" field
			drugInfoList.sort(Comparator.comparing(m -> m.get("Drug_Name")));

			// Create a custom response object with the sorted drug names and a message
			CustomResponse<List<Map<String, String>>> response = new CustomResponse<>();
			if (!drugInfoList.isEmpty()) {
				response.setMessage(CustomMessage.MESSAGE_SUCCESS);
				response.setData(drugInfoList);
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
	
	@GetMapping("/getAllMushasNames")
	public ResponseEntity<CustomResponse<List<Map<String, String>>>> getAllMushasNames() {
		try {
			MongoCollection<Document> collection = mongoTemplate.getCollection("m_mushas_info");

			// Perform a find operation to get all documents with non-null "Drug_Name"
			List<Document> documents = collection.find(Filters.ne("Musha_Name", null)).into(new ArrayList<>());

			// Extract drug names and English names from the documents
			List<Map<String, String>> drugInfoList = new ArrayList<>();
			for (Document doc : documents) {
				String drugName = doc.getString("Musha_Name");
				String photo = doc.getString("Photo");
				if (drugName != null && photo != null) {
					Map<String, String> drugInfo = new HashMap<>();
					drugInfo.put("Drug_Name", drugName);
					drugInfo.put("Photo", "http://localhost:8081/images/" + photo); // prepend base URL
					drugInfoList.add(drugInfo);
				}
			}

			// Sort drugInfoList based on "Drug_Name" field
			drugInfoList.sort(Comparator.comparing(m -> m.get("Drug_Name")));

			// Create a custom response object with the sorted drug names and a message
			CustomResponse<List<Map<String, String>>> response = new CustomResponse<>();
			if (!drugInfoList.isEmpty()) {
				response.setMessage(CustomMessage.MESSAGE_SUCCESS);
				response.setData(drugInfoList);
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
