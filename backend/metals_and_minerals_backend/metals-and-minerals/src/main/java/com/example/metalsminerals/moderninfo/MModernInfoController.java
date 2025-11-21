package com.example.metalsminerals.moderninfo;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.bson.Document;
import org.bson.conversions.Bson;

import com.example.metalsminerals.customresponse.CustomMessage;
import com.example.metalsminerals.customresponse.CustomResponse;
import com.mongodb.client.MongoCollection;
import com.mongodb.client.model.Filters;
import com.mongodb.client.model.Projections;

import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.regex.Pattern;

@RestController
@RequestMapping("/moderninfo")
//@CrossOrigin(origins = "http://localhost:3000")
//@CrossOrigin(origins = "http://192.168.1.140:3000")
public class MModernInfoController {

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
				String englishName = doc.getString("English");
				if (drugName != null && englishName != null) {
					Map<String, String> drugInfo = new HashMap<>();
					drugInfo.put("Drug_Name", drugName);
					drugInfo.put("English", englishName);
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

	@PostMapping("/getDrugInfoByMineralId")
	public ResponseEntity<CustomResponse<List<Document>>> getDrugInfoByMineralId(
			@RequestBody Map<String, String> requestBody) {
		try {
			String drugName = requestBody.get("Drug_Name");
			if (drugName == null) {
				return new ResponseEntity<>(HttpStatus.BAD_REQUEST);
			}

			MongoCollection<Document> collection = mongoTemplate.getCollection("m_modern_info_drugs");

			// Projection to exclude the _id, Mineral_Id, and Drug_Name fields
			Bson projection = Projections.fields(Projections.excludeId(),
					Projections.exclude("Mineral_Id", "Drug_Name"));

			// Perform a find operation to get all documents with Mineral_Id containing the
			// drug name
			Bson filter = Filters.regex("Mineral_Id", Pattern.compile(drugName, Pattern.CASE_INSENSITIVE));
			List<Document> documents = collection.find(filter).projection(projection).into(new ArrayList<>());

			// Create a custom response object with the documents matching the filter and a
			// message
			CustomResponse<List<Document>> response = new CustomResponse<>();
			if (!documents.isEmpty()) {
				response.setMessage(CustomMessage.MESSAGE_SUCCESS);
				response.setData(documents);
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
