package com.example.metalsminerals.toxicity;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.bson.Document;
import org.bson.conversions.Bson;
import static com.mongodb.client.model.Filters.eq;
import static com.mongodb.client.model.Filters.and;

import com.example.metalsminerals.customresponse.CustomMessage;
import com.example.metalsminerals.customresponse.CustomResponse;
import com.mongodb.client.MongoCollection;
import com.mongodb.client.model.Filters;
import com.mongodb.client.model.Projections;
import com.mongodb.client.model.Sorts;
import com.mongodb.client.model.Updates;

import java.util.ArrayList;
import java.util.Collections;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.regex.Pattern;

@RestController
@RequestMapping("/toxicity")
//@CrossOrigin(origins = "http://localhost:3000")
//@CrossOrigin(origins = "http://192.168.1.140:3000")
public class MToxicityController {

	@Autowired
	private MongoTemplate mongoTemplate;

	@PostMapping("/getDrugCriteria")
	public ResponseEntity<CustomResponse<Map<String, String>>> getDrugCriteria(
			@RequestBody Map<String, String> requestBody) {
		try {
			String drugName = requestBody.get("Drug_Name");
			String book = requestBody.get("Book");

			if (drugName == null || book == null) {
				return new ResponseEntity<>(HttpStatus.BAD_REQUEST);
			}

			// Assuming your MongoDB collection is named "m_drugs"
			MongoCollection<Document> collection = mongoTemplate.getCollection("m_drugs");

			// Filter criteria
			Bson filter = Filters.and(Filters.eq("Drug_Name", drugName), Filters.eq("Book", book));

			// Projection to include only the Selection_Criteria and Exclusion_Criteria
			// fields in the desired order
			Bson projection = Projections.fields(Projections.include("Effects_of_Raw_Drug_Use", "Toxic_Effects"),
					Projections.excludeId() // Exclude MongoDB internal _id field
			);

			// Perform a find operation to get the document matching the filter
			Document document = collection.find(filter).projection(projection).first();

			// Create a custom response object with the criteria and a message
			CustomResponse<Map<String, String>> response = new CustomResponse<>();
			if (document != null) {
				Map<String, String> criteria = new LinkedHashMap<>(); // Using LinkedHashMap to maintain insertion order
				criteria.put("Effects_of_Raw_Drug_Use", document.getString("Effects_of_Raw_Drug_Use"));
				criteria.put("Effect_of_Semifinished_Product", document.getString("Toxic_Effects"));
				response.setMessage(CustomMessage.MESSAGE_SUCCESS);
				response.setData(criteria);
				return new ResponseEntity<>(response, HttpStatus.OK);
			} else {
				response.setMessage(CustomMessage.MESSAGE_FAILURE);
				response.setData(Collections.emptyMap());
				return new ResponseEntity<>(response, HttpStatus.NOT_FOUND);
			}
		} catch (Exception e) {
			return new ResponseEntity<>(HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}

	@PutMapping("/updateDrugEffects")
	public ResponseEntity<?> updateDrugEffects(@RequestBody Map<String, Object> request) {
		try {
			String drugName = (String) request.get("Drug_Name");
			String book = (String) request.get("Book");

			if (drugName == null || book == null) {
				return ResponseEntity.badRequest().body("Drug_Name and Book are required fields.");
			}

			// Get the m_drugs collection
			MongoCollection<Document> drugsCollection = mongoTemplate.getCollection("m_drugs");

			// Find the existing drug document
			Document existingDrug = drugsCollection.find(and(eq("Drug_Name", drugName), eq("Book", book))).first();
			if (existingDrug == null) {
				return ResponseEntity.status(HttpStatus.NOT_FOUND)
						.body(new CustomResponse<>(CustomMessage.MESSAGE_FAILURE, "Drug not found."));
			}

			// Remove identifier fields from the request
			request.remove("Drug_Name");
			request.remove("Book");

			// **Convert "Effect_of_Semifinished_Product" → "Toxic_Effects" before
			// updating**
			if (request.containsKey("Effect_of_Semifinished_Product")) {
				request.put("Toxic_Effects", request.remove("Effect_of_Semifinished_Product"));
			}

			// Apply updates to the document
			List<Bson> updateOperations = new ArrayList<>();
			for (Map.Entry<String, Object> entry : request.entrySet()) {
				updateOperations.add(Updates.set(entry.getKey(), entry.getValue()));
			}

			if (!updateOperations.isEmpty()) {
				drugsCollection.updateOne(and(eq("Drug_Name", drugName), eq("Book", book)),
						Updates.combine(updateOperations));
			}

			// Retrieve the updated document with only the required fields
			Document updatedDrug = drugsCollection.find(and(eq("Drug_Name", drugName), eq("Book", book)))
					.projection(Projections.fields(Projections.include("Effects_of_Raw_Drug_Use", "Toxic_Effects"),
							Projections.excludeId()))
					.first();

			if (updatedDrug == null) {
				return ResponseEntity.status(HttpStatus.NOT_FOUND)
						.body(new CustomResponse<>(CustomMessage.MESSAGE_FAILURE, "Updated drug not found."));
			}

			// **Return the modified response with "Effect_of_Semifinished_Product" instead
			// of "Toxic_Effects"**
			Map<String, Object> responseMap = new LinkedHashMap<>();
			responseMap.put("Effects_of_Raw_Drug_Use", updatedDrug.getString("Effects_of_Raw_Drug_Use"));
			responseMap.put("Effect_of_Semifinished_Product", updatedDrug.getString("Toxic_Effects"));

			return ResponseEntity
					.ok(new CustomResponse<>(CustomMessage.MESSAGE_SUCCESS, Collections.singletonList(responseMap)));

		} catch (Exception e) {
			return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
					.body(new CustomResponse<>(CustomMessage.MESSAGE_FAILURE, "An error occurred: " + e.getMessage()));
		}
	}

	@PostMapping("/getDrugInfoByDrugName")
	public ResponseEntity<CustomResponse<List<Document>>> getDrugInfoByMineralId(
			@RequestBody Map<String, String> requestBody) {
		try {
			String drugName = requestBody.get("Drug_Name");
			if (drugName == null) {
				return new ResponseEntity<>(HttpStatus.BAD_REQUEST);
			}

			MongoCollection<Document> collection = mongoTemplate.getCollection("m_modern_info_drugs");

			// Projection to include only the specified fields and exclude the _id field
			Bson projection = Projections.fields(Projections.include("Toxicity_and_Antidote"), Projections.excludeId());

			// Sorting by the sequence field in ascending order
			Bson sort = Sorts.ascending("sequence");

			// Perform a find operation to get all documents with Mineral_Id containing the
			// drug name
			Bson filter = Filters.regex("Drug_Name", Pattern.compile(drugName, Pattern.CASE_INSENSITIVE));
			List<Document> documents = collection.find(filter).projection(projection).sort(sort)
					.into(new ArrayList<>());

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
