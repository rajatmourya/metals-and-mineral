package com.example.metalsminerals.information;

import com.example.metalsminerals.customresponse.CustomMessage;
import com.example.metalsminerals.customresponse.CustomResponse;
import com.mongodb.client.FindIterable;
import com.mongodb.client.MongoCollection;
import com.mongodb.client.model.Filters;
import com.mongodb.client.model.Projections;
import com.mongodb.client.model.Sorts;
import com.mongodb.client.model.Updates;

import org.bson.Document;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import static com.mongodb.client.model.Filters.eq;
import static com.mongodb.client.model.Filters.and;

import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/information")
//@CrossOrigin(origins = "http://localhost:3000")
//@CrossOrigin(origins = "http://192.168.1.140:3000")
public class MInformationController {

	@Autowired
	private MongoTemplate mongoTemplate;

	@PostMapping("/getBookNamesByDrugName")
	public ResponseEntity<CustomResponse<List<String>>> getBookNamesByDrugName(
			@RequestBody Map<String, String> requestBody) {
		try {
			String drugName = requestBody.get("Drug_Name");
			if (drugName == null || drugName.isEmpty()) {
				return ResponseEntity.badRequest().body(createErrorResponse("Drug name is required"));
			}

			MongoCollection<Document> drugsCollection = mongoTemplate.getCollection("m_drugs");
			FindIterable<Document> drugDocuments = drugsCollection.find(new Document("Drug_Name", drugName));

			List<String> bookCodes = new ArrayList<>();
			for (Document drugDocument : drugDocuments) {
				String bookCode = drugDocument.getString("Book");
				if (bookCode != null && !bookCode.isEmpty()) {
					bookCodes.add(bookCode);
				}
			}

			if (bookCodes.isEmpty()) {
				CustomResponse<List<String>> errorResponse = createErrorResponse(CustomMessage.MESSAGE_FAILURE);
				return ResponseEntity.status(HttpStatus.NOT_FOUND).body(errorResponse);
			}

			MongoCollection<Document> bookCollection = mongoTemplate.getCollection("m_books");
			FindIterable<Document> bookDocuments = bookCollection
					.find(new Document("BookCode", new Document("$in", bookCodes)))
					.sort(Sorts.ascending("BookEnglish"));

			List<String> bookNames = new ArrayList<>();
			for (Document bookDocument : bookDocuments) {
				String bookName = bookDocument.getString("BookEnglish");
				if (bookName != null && !bookName.isEmpty()) {
					bookNames.add(bookName);
				}
			}

			if (bookNames.isEmpty()) {
				CustomResponse<List<String>> errorResponse = createErrorResponse(CustomMessage.MESSAGE_FAILURE);
				return ResponseEntity.status(HttpStatus.NOT_FOUND).body(errorResponse);
			}

			CustomResponse<List<String>> response = new CustomResponse<>();
			response.setMessage(CustomMessage.MESSAGE_SUCCESS);
			response.setData(bookNames);
			return ResponseEntity.ok().body(response);
		} catch (Exception e) {
			return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
					.body(createErrorResponse(CustomMessage.MESSAGE_FAILURE));
		}
	}

	private CustomResponse<List<String>> createErrorResponse(String message) {
		CustomResponse<List<String>> errorResponse = new CustomResponse<>();
		errorResponse.setMessage(message);
		errorResponse.setData(Collections.emptyList());
		return errorResponse;
	}

	@GetMapping("/getAllYantraNames")
	public ResponseEntity<CustomResponse<List<Map<String, String>>>> getAllDrugNames() {
		try {
			MongoCollection<Document> collection = mongoTemplate.getCollection("m_yantras_info");

			// Perform a find operation to get all documents with non-null "Yantra_Name"
			List<Document> documents = collection.find(Filters.ne("Yantra_Name", null)).into(new ArrayList<>());

			// Extract yantra names and English names from the documents
			List<Map<String, String>> drugInfoList = new ArrayList<>();
			for (Document doc : documents) {
				String yantraName = doc.getString("Yantra_Name");
				String englishName = doc.getString("English");
				if (yantraName != null && englishName != null) {
					Map<String, String> drugInfo = new HashMap<>();
					drugInfo.put("Drug_Name", yantraName); // Change the key to "Drug_Name"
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

	@GetMapping("/getAllPutasNames")
	public ResponseEntity<CustomResponse<List<Map<String, String>>>> getAllPutasNames() {
		try {
			MongoCollection<Document> collection = mongoTemplate.getCollection("m_putas_info");

			// Perform a find operation to get all documents with non-null "Yantra_Name"
			List<Document> documents = collection.find(Filters.ne("Puta_Name", null)).into(new ArrayList<>());

			// Extract yantra names and English names from the documents
			List<Map<String, String>> drugInfoList = new ArrayList<>();
			for (Document doc : documents) {
				String yantraName = doc.getString("Puta_Name");
				String englishName = doc.getString("English");
				if (yantraName != null && englishName != null) {
					Map<String, String> drugInfo = new HashMap<>();
					drugInfo.put("Drug_Name", yantraName);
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

	@GetMapping("/getAllMushasNames")
	public ResponseEntity<CustomResponse<List<Map<String, String>>>> getAllMushasNames() {
		try {
			MongoCollection<Document> collection = mongoTemplate.getCollection("m_mushas_info");

			// Perform a find operation to get all documents with non-null "Yantra_Name"
			List<Document> documents = collection.find(Filters.ne("Musha_Name", null)).into(new ArrayList<>());

			// Extract yantra names and English names from the documents
			List<Map<String, String>> drugInfoList = new ArrayList<>();
			for (Document doc : documents) {
				String yantraName = doc.getString("Musha_Name");
				String englishName = doc.getString("English");
				if (yantraName != null && englishName != null) {
					Map<String, String> drugInfo = new HashMap<>();
					drugInfo.put("Drug_Name", yantraName);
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

	@GetMapping("/getAllKoshthisNames")
	public ResponseEntity<CustomResponse<List<Map<String, String>>>> getAllKoshthisNames() {
		try {
			MongoCollection<Document> collection = mongoTemplate.getCollection("m_koshthis_info");

			// Perform a find operation to get all documents with non-null "Yantra_Name"
			List<Document> documents = collection.find(Filters.ne("Koshthi_Name", null)).into(new ArrayList<>());

			// Extract yantra names and English names from the documents
			List<Map<String, String>> drugInfoList = new ArrayList<>();
			for (Document doc : documents) {
				String yantraName = doc.getString("Koshthi_Name");
				String englishName = doc.getString("English");
				if (yantraName != null && englishName != null) {
					Map<String, String> drugInfo = new HashMap<>();
					drugInfo.put("Drug_Name", yantraName);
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

	@PostMapping("/getDrugInfoByBookName")
	public ResponseEntity<?> getDrugInfoByBookName(@RequestBody Map<String, String> request) {
		try {
			String drugName = request.get("Drug_Name");
			String bookEnglish = request.get("BookEnglish");

			// Get the m_books collection
			MongoCollection<Document> booksCollection = mongoTemplate.getCollection("m_books");

			// Find the book document based on BookEnglish
			Document bookDocument = booksCollection.find(eq("BookEnglish", bookEnglish))
					.projection(Projections.excludeId()).first();
			if (bookDocument == null) {
				// Return response when book not found
				return ResponseEntity.status(HttpStatus.NOT_FOUND)
						.body(new CustomResponse<>(CustomMessage.MESSAGE_FAILURE, Collections.emptyList()));
			}

			String bookCode = bookDocument.getString("BookCode");

			// Get the m_drugs collection
			MongoCollection<Document> drugsCollection = mongoTemplate.getCollection("m_drugs");

			// Find the drug document based on Drug_Name and Book
			Document drugDocument = drugsCollection.find(and(eq("Drug_Name", drugName), eq("Book", bookCode)))
					.projection(Projections.excludeId()).first();
			if (drugDocument == null) {
				// Return response when drug not found
				return ResponseEntity.status(HttpStatus.NOT_FOUND)
						.body(new CustomResponse<>(CustomMessage.MESSAGE_FAILURE, Collections.emptyList()));
			}

			// Filter out fields with null values and specified fields
			for (String key : new ArrayList<>(drugDocument.keySet())) {
				if (drugDocument.get(key) == null || key.equals("Drug_Name") || key.equals("Book")
						|| key.equals("check") || key.equals("Text_Code")) {
					drugDocument.remove(key);
				}
			}

			// Create a custom response object with the drug document and a success message
			CustomResponse<Document> response = new CustomResponse<>();
			response.setMessage(CustomMessage.MESSAGE_SUCCESS);
			response.setData(Collections.singletonList(drugDocument));
			return ResponseEntity.ok(response);
		} catch (Exception e) {
			return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
		}
	}

	@PutMapping("/updateDrugInfo")
	public ResponseEntity<?> updateDrugInfo(@RequestBody Map<String, Object> request) {
		try {
			String drugName = (String) request.get("Drug_Name");
			String bookEnglish = (String) request.get("BookEnglish");

			if (drugName == null || bookEnglish == null) {
				return ResponseEntity.badRequest().body("Drug_Name and BookEnglish are required fields.");
			}

			// Get the m_books collection
			MongoCollection<Document> booksCollection = mongoTemplate.getCollection("m_books");
			Document bookDocument = booksCollection.find(eq("BookEnglish", bookEnglish)).first();
			if (bookDocument == null) {
				return ResponseEntity.status(HttpStatus.NOT_FOUND)
						.body(new CustomResponse<>(CustomMessage.MESSAGE_FAILURE, "Book not found."));
			}

			String bookCode = bookDocument.getString("BookCode");

			// Get the m_drugs collection
			MongoCollection<Document> drugsCollection = mongoTemplate.getCollection("m_drugs");

			// Find the existing drug document
			Document existingDrug = drugsCollection.find(and(eq("Drug_Name", drugName), eq("Book", bookCode))).first();
			if (existingDrug == null) {
				return ResponseEntity.status(HttpStatus.NOT_FOUND)
						.body(new CustomResponse<>(CustomMessage.MESSAGE_FAILURE, "Drug not found."));
			}

			// Remove identifier fields from the request (don't update these fields)
			request.remove("Drug_Name");
			request.remove("BookEnglish");
			request.remove("Book");

			// Update the document with provided fields
			for (Map.Entry<String, Object> entry : request.entrySet()) {
				drugsCollection.updateOne(and(eq("Drug_Name", drugName), eq("Book", bookCode)),
						Updates.set(entry.getKey(), entry.getValue()));
			}

			// Retrieve the updated drug document just like in the getDrugInfoByBookName
			// method
			Document updatedDrug = drugsCollection.find(and(eq("Drug_Name", drugName), eq("Book", bookCode)))
					.projection(Projections.excludeId()).first();

			if (updatedDrug == null) {
				return ResponseEntity.status(HttpStatus.NOT_FOUND)
						.body(new CustomResponse<>(CustomMessage.MESSAGE_FAILURE, "Updated drug not found."));
			}

			// Remove null fields or unnecessary fields
			for (String key : new ArrayList<>(updatedDrug.keySet())) {
				if (updatedDrug.get(key) == null || key.equals("Drug_Name") || key.equals("Book") || key.equals("check")
						|| key.equals("Text_Code")) {
					updatedDrug.remove(key);
				}
			}

			// Return the updated drug information
			return ResponseEntity
					.ok(new CustomResponse<>(CustomMessage.MESSAGE_SUCCESS, Collections.singletonList(updatedDrug)));

		} catch (Exception e) {
			return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
					.body(new CustomResponse<>(CustomMessage.MESSAGE_FAILURE, "An error occurred: " + e.getMessage()));
		}
	}

	@PostMapping("/getBookNamesByYantraName")
	public ResponseEntity<CustomResponse<List<String>>> getBookNamesByYantraName(
			@RequestBody Map<String, String> requestBody) {
		try {
			String drugName = requestBody.get("Drug_Name");
			if (drugName == null || drugName.isEmpty()) {
				return ResponseEntity.badRequest().body(createErrorResponse("Drug name is required"));
			}

			MongoCollection<Document> drugsCollection = mongoTemplate.getCollection("m_yantras");
			FindIterable<Document> drugDocuments = drugsCollection.find(new Document("Yantra_Name", drugName));

			List<String> bookCodes = new ArrayList<>();
			for (Document drugDocument : drugDocuments) {
				String bookCode = drugDocument.getString("Book");
				if (bookCode != null && !bookCode.isEmpty()) {
					bookCodes.add(bookCode);
				}
			}

			if (bookCodes.isEmpty()) {
				CustomResponse<List<String>> errorResponse = createErrorResponse(CustomMessage.MESSAGE_FAILURE);
				return ResponseEntity.status(HttpStatus.NOT_FOUND).body(errorResponse);
			}

			MongoCollection<Document> bookCollection = mongoTemplate.getCollection("m_books");
			FindIterable<Document> bookDocuments = bookCollection
					.find(new Document("BookCode", new Document("$in", bookCodes)))
					.sort(Sorts.ascending("BookEnglish"));

			List<String> bookNames = new ArrayList<>();
			for (Document bookDocument : bookDocuments) {
				String bookName = bookDocument.getString("BookEnglish");
				if (bookName != null && !bookName.isEmpty()) {
					bookNames.add(bookName);
				}
			}

			if (bookNames.isEmpty()) {
				CustomResponse<List<String>> errorResponse = createErrorResponse(CustomMessage.MESSAGE_FAILURE);
				return ResponseEntity.status(HttpStatus.NOT_FOUND).body(errorResponse);
			}

			CustomResponse<List<String>> response = new CustomResponse<>();
			response.setMessage(CustomMessage.MESSAGE_SUCCESS);
			response.setData(bookNames);
			return ResponseEntity.ok().body(response);
		} catch (Exception e) {
			return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
					.body(createErrorResponse(CustomMessage.MESSAGE_FAILURE));
		}
	}

	@PostMapping("/getBookNamesByPutaName")
	public ResponseEntity<CustomResponse<List<String>>> getBookNamesByPutaName(
			@RequestBody Map<String, String> requestBody) {
		try {
			String drugName = requestBody.get("Drug_Name");
			if (drugName == null || drugName.isEmpty()) {
				return ResponseEntity.badRequest().body(createErrorResponse("Drug name is required"));
			}

			MongoCollection<Document> drugsCollection = mongoTemplate.getCollection("m_putas");
			FindIterable<Document> drugDocuments = drugsCollection.find(new Document("Puta_Name", drugName));

			List<String> bookCodes = new ArrayList<>();
			for (Document drugDocument : drugDocuments) {
				String bookCode = drugDocument.getString("Book");
				if (bookCode != null && !bookCode.isEmpty()) {
					bookCodes.add(bookCode);
				}
			}

			if (bookCodes.isEmpty()) {
				CustomResponse<List<String>> errorResponse = createErrorResponse(CustomMessage.MESSAGE_FAILURE);
				return ResponseEntity.status(HttpStatus.NOT_FOUND).body(errorResponse);
			}

			MongoCollection<Document> bookCollection = mongoTemplate.getCollection("m_books");
			FindIterable<Document> bookDocuments = bookCollection
					.find(new Document("BookCode", new Document("$in", bookCodes)))
					.sort(Sorts.ascending("BookEnglish"));

			List<String> bookNames = new ArrayList<>();
			for (Document bookDocument : bookDocuments) {
				String bookName = bookDocument.getString("BookEnglish");
				if (bookName != null && !bookName.isEmpty()) {
					bookNames.add(bookName);
				}
			}

			if (bookNames.isEmpty()) {
				CustomResponse<List<String>> errorResponse = createErrorResponse(CustomMessage.MESSAGE_FAILURE);
				return ResponseEntity.status(HttpStatus.NOT_FOUND).body(errorResponse);
			}

			CustomResponse<List<String>> response = new CustomResponse<>();
			response.setMessage(CustomMessage.MESSAGE_SUCCESS);
			response.setData(bookNames);
			return ResponseEntity.ok().body(response);
		} catch (Exception e) {
			return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
					.body(createErrorResponse(CustomMessage.MESSAGE_FAILURE));
		}
	}

	@PostMapping("/getBookNamesByMushaName")
	public ResponseEntity<CustomResponse<List<String>>> getBookNamesByMushaName(
			@RequestBody Map<String, String> requestBody) {
		try {
			String drugName = requestBody.get("Drug_Name");
			if (drugName == null || drugName.isEmpty()) {
				return ResponseEntity.badRequest().body(createErrorResponse("Drug name is required"));
			}

			MongoCollection<Document> drugsCollection = mongoTemplate.getCollection("m_mushas");
			FindIterable<Document> drugDocuments = drugsCollection.find(new Document("Musha_Name", drugName));

			List<String> bookCodes = new ArrayList<>();
			for (Document drugDocument : drugDocuments) {
				String bookCode = drugDocument.getString("Book");
				if (bookCode != null && !bookCode.isEmpty()) {
					bookCodes.add(bookCode);
				}
			}

			if (bookCodes.isEmpty()) {
				CustomResponse<List<String>> errorResponse = createErrorResponse(CustomMessage.MESSAGE_FAILURE);
				return ResponseEntity.status(HttpStatus.NOT_FOUND).body(errorResponse);
			}

			MongoCollection<Document> bookCollection = mongoTemplate.getCollection("m_books");
			FindIterable<Document> bookDocuments = bookCollection
					.find(new Document("BookCode", new Document("$in", bookCodes)))
					.sort(Sorts.ascending("BookEnglish"));

			List<String> bookNames = new ArrayList<>();
			for (Document bookDocument : bookDocuments) {
				String bookName = bookDocument.getString("BookEnglish");
				if (bookName != null && !bookName.isEmpty()) {
					bookNames.add(bookName);
				}
			}

			if (bookNames.isEmpty()) {
				CustomResponse<List<String>> errorResponse = createErrorResponse(CustomMessage.MESSAGE_FAILURE);
				return ResponseEntity.status(HttpStatus.NOT_FOUND).body(errorResponse);
			}

			CustomResponse<List<String>> response = new CustomResponse<>();
			response.setMessage(CustomMessage.MESSAGE_SUCCESS);
			response.setData(bookNames);
			return ResponseEntity.ok().body(response);
		} catch (Exception e) {
			return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
					.body(createErrorResponse(CustomMessage.MESSAGE_FAILURE));
		}
	}

	@PostMapping("/getBookNamesByKoshthiName")
	public ResponseEntity<CustomResponse<List<String>>> getBookNamesByKoshthiName(
			@RequestBody Map<String, String> requestBody) {
		try {
			String drugName = requestBody.get("Drug_Name");
			if (drugName == null || drugName.isEmpty()) {
				CustomResponse<List<String>> errorResponse = createErrorResponse("Drug name is required");
				return ResponseEntity.badRequest().body(errorResponse);
			}

			MongoCollection<Document> drugsCollection = mongoTemplate.getCollection("m_koshthis");
			FindIterable<Document> drugDocuments = drugsCollection.find(new Document("Koshthi_Name", drugName));

			List<String> bookCodes = new ArrayList<>();
			for (Document drugDocument : drugDocuments) {
				String bookCode = drugDocument.getString("Book");
				if (bookCode != null && !bookCode.isEmpty()) {
					bookCodes.add(bookCode);
				}
			}

			if (bookCodes.isEmpty()) {
				CustomResponse<List<String>> errorResponse = createErrorResponse(CustomMessage.MESSAGE_FAILURE);
				return ResponseEntity.status(HttpStatus.NOT_FOUND).body(errorResponse);
			}

			MongoCollection<Document> bookCollection = mongoTemplate.getCollection("m_books");
			FindIterable<Document> bookDocuments = bookCollection
					.find(new Document("BookCode", new Document("$in", bookCodes)))
					.sort(Sorts.ascending("BookEnglish"));

			List<String> bookNames = new ArrayList<>();
			for (Document bookDocument : bookDocuments) {
				String bookName = bookDocument.getString("BookEnglish");
				if (bookName != null && !bookName.isEmpty()) {
					bookNames.add(bookName);
				}
			}

			if (bookNames.isEmpty()) {
				CustomResponse<List<String>> errorResponse = createErrorResponse(CustomMessage.MESSAGE_FAILURE);
				return ResponseEntity.status(HttpStatus.NOT_FOUND).body(errorResponse);
			}

			CustomResponse<List<String>> response = new CustomResponse<>();
			response.setMessage(CustomMessage.MESSAGE_SUCCESS);
			response.setData(bookNames);
			return ResponseEntity.ok().body(response);
		} catch (Exception e) {
			CustomResponse<List<String>> errorResponse = createErrorResponse(CustomMessage.MESSAGE_FAILURE);
			return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(errorResponse);
		}
	}

	@PostMapping("/getYantraInfoByBookName")
	public ResponseEntity<CustomResponse<List<Document>>> getYantraInfoByBookName(
			@RequestBody Map<String, String> request) {
		try {
			String drugName = request.get("Drug_Name");
			String bookEnglish = request.get("BookEnglish");

			// Get the m_books collection
			MongoCollection<Document> booksCollection = mongoTemplate.getCollection("m_books");

			// Find the book document based on BookEnglish
			Document bookDocument = booksCollection.find(eq("BookEnglish", bookEnglish))
					.projection(Projections.excludeId()).first();
			if (bookDocument == null) {
				CustomResponse<List<Document>> response = new CustomResponse<>();
				response.setMessage(CustomMessage.MESSAGE_FAILURE);
				response.setData(Collections.emptyList());
				return new ResponseEntity<>(response, HttpStatus.NOT_FOUND);
			}

			String bookCode = bookDocument.getString("BookCode");

			// Get the m_drugs collection
			MongoCollection<Document> drugsCollection = mongoTemplate.getCollection("m_yantras");

			// Find the drug document based on Drug_Name and Book
			Document drugDocument = drugsCollection.find(and(eq("Yantra_Name", drugName), eq("Book", bookCode)))
					.projection(Projections.excludeId()).first();
			if (drugDocument == null) {
				CustomResponse<List<Document>> response = new CustomResponse<>();
				response.setMessage(CustomMessage.MESSAGE_FAILURE);
				response.setData(Collections.emptyList());
				return new ResponseEntity<>(response, HttpStatus.NOT_FOUND);
			}

			// Filter out fields with null values and specified fields
			for (String key : new ArrayList<>(drugDocument.keySet())) {
				if (drugDocument.get(key) == null || key.equals("Book") || key.equals("txtcode") || key.equals("Photo")
						|| key.equals("checked")) {
					drugDocument.remove(key);
				}
			}

			// Create a custom response object with the drug document and a success message
			CustomResponse<List<Document>> response = new CustomResponse<>();
			response.setMessage(CustomMessage.MESSAGE_SUCCESS);
			response.setData(Collections.singletonList(drugDocument));
			return new ResponseEntity<>(response, HttpStatus.OK);
		} catch (Exception e) {
			return new ResponseEntity<>(HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}

	@PutMapping("/updateYantraInfo")
	public ResponseEntity<?> updateYantraInfo(@RequestBody Map<String, Object> request) {
		try {
			String yantraName = (String) request.get("Yantra_Name");
			String bookEnglish = (String) request.get("BookEnglish");

			if (yantraName == null || bookEnglish == null) {
				return ResponseEntity.badRequest().body("Yantra_Name and BookEnglish are required fields.");
			}

			// Get the m_books collection
			MongoCollection<Document> booksCollection = mongoTemplate.getCollection("m_books");
			Document bookDocument = booksCollection.find(eq("BookEnglish", bookEnglish)).first();

			if (bookDocument == null) {
				return ResponseEntity.status(HttpStatus.NOT_FOUND)
						.body(new CustomResponse<>(CustomMessage.MESSAGE_FAILURE, "Book not found."));
			}

			String bookCode = bookDocument.getString("BookCode");

			// Get the m_yantras collection
			MongoCollection<Document> yantrasCollection = mongoTemplate.getCollection("m_yantras");

			// Find the existing yantra document
			Document existingYantra = yantrasCollection.find(and(eq("Yantra_Name", yantraName), eq("Book", bookCode)))
					.first();

			if (existingYantra == null) {
				return ResponseEntity.status(HttpStatus.NOT_FOUND)
						.body(new CustomResponse<>(CustomMessage.MESSAGE_FAILURE, "Yantra not found."));
			}

			// Remove identifier fields from the request (to prevent updating these fields)
			request.remove("Yantra_Name");
			request.remove("BookEnglish");
			request.remove("Book");

			// Update the document with provided fields
			for (Map.Entry<String, Object> entry : request.entrySet()) {
				yantrasCollection.updateOne(and(eq("Yantra_Name", yantraName), eq("Book", bookCode)),
						Updates.set(entry.getKey(), entry.getValue()));
			}

			// Retrieve the updated Yantra document
			Document updatedYantra = yantrasCollection.find(and(eq("Yantra_Name", yantraName), eq("Book", bookCode)))
					.projection(Projections.excludeId()).first();

			if (updatedYantra == null) {
				return ResponseEntity.status(HttpStatus.NOT_FOUND)
						.body(new CustomResponse<>(CustomMessage.MESSAGE_FAILURE, "Updated yantra not found."));
			}

			// Remove null fields or unnecessary fields
			for (String key : new ArrayList<>(updatedYantra.keySet())) {
				if (updatedYantra.get(key) == null || key.equals("Book") || key.equals("txtcode") || key.equals("Photo")
						|| key.equals("checked")) {
					updatedYantra.remove(key);
				}
			}

			// Return the updated yantra information
			return ResponseEntity
					.ok(new CustomResponse<>(CustomMessage.MESSAGE_SUCCESS, Collections.singletonList(updatedYantra)));

		} catch (Exception e) {
			return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
					.body(new CustomResponse<>(CustomMessage.MESSAGE_FAILURE, "An error occurred: " + e.getMessage()));
		}
	}

	@PostMapping("/getPutaInfoByBookName")
	public ResponseEntity<CustomResponse<List<Document>>> getPutaInfoByBookName(
			@RequestBody Map<String, String> request) {
		try {
			String drugName = request.get("Drug_Name");
			String bookEnglish = request.get("BookEnglish");

			// Get the m_books collection
			MongoCollection<Document> booksCollection = mongoTemplate.getCollection("m_books");

			// Find the book document based on BookEnglish
			Document bookDocument = booksCollection.find(eq("BookEnglish", bookEnglish))
					.projection(Projections.excludeId()).first();
			if (bookDocument == null) {
				CustomResponse<List<Document>> response = new CustomResponse<>();
				response.setMessage(CustomMessage.MESSAGE_FAILURE);
				response.setData(Collections.emptyList());
				return new ResponseEntity<>(response, HttpStatus.NOT_FOUND);
			}

			String bookCode = bookDocument.getString("BookCode");

			// Get the m_drugs collection
			MongoCollection<Document> drugsCollection = mongoTemplate.getCollection("m_putas");

			// Find the drug document based on Drug_Name and Book
			Document drugDocument = drugsCollection.find(and(eq("Puta_Name", drugName), eq("Book", bookCode)))
					.projection(Projections.excludeId()).first();
			if (drugDocument == null) {
				CustomResponse<List<Document>> response = new CustomResponse<>();
				response.setMessage(CustomMessage.MESSAGE_FAILURE);
				response.setData(Collections.emptyList());
				return new ResponseEntity<>(response, HttpStatus.NOT_FOUND);
			}

			// Filter out fields with null values and specified fields
			for (String key : new ArrayList<>(drugDocument.keySet())) {
				if (drugDocument.get(key) == null || key.equals("Book") || key.equals("txtCode")
						|| key.equals("photo")) {
					drugDocument.remove(key);
				}
			}

			// Create a custom response object with the drug document and a success message
			CustomResponse<List<Document>> response = new CustomResponse<>();
			response.setMessage(CustomMessage.MESSAGE_SUCCESS);
			response.setData(Collections.singletonList(drugDocument));
			return new ResponseEntity<>(response, HttpStatus.OK);
		} catch (Exception e) {
			return new ResponseEntity<>(HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}

	@PutMapping("/updatePutaInfo")
	public ResponseEntity<?> updatePutaInfo(@RequestBody Map<String, Object> request) {
		try {
			String putaName = (String) request.get("Puta_Name");
			String bookEnglish = (String) request.get("BookEnglish");

			if (putaName == null || bookEnglish == null) {
				return ResponseEntity.badRequest().body("Puta_Name and BookEnglish are required fields.");
			}

			// Get the m_books collection
			MongoCollection<Document> booksCollection = mongoTemplate.getCollection("m_books");
			Document bookDocument = booksCollection.find(eq("BookEnglish", bookEnglish)).first();
			if (bookDocument == null) {
				return ResponseEntity.status(HttpStatus.NOT_FOUND)
						.body(new CustomResponse<>(CustomMessage.MESSAGE_FAILURE, "Book not found."));
			}

			String bookCode = bookDocument.getString("BookCode");

			// Get the m_putas collection
			MongoCollection<Document> putasCollection = mongoTemplate.getCollection("m_putas");

			// Find the existing puta document
			Document existingPuta = putasCollection.find(and(eq("Puta_Name", putaName), eq("Book", bookCode))).first();
			if (existingPuta == null) {
				return ResponseEntity.status(HttpStatus.NOT_FOUND)
						.body(new CustomResponse<>(CustomMessage.MESSAGE_FAILURE, "Puta not found."));
			}

			// Remove identifier fields from the request (don't update these fields)
			request.remove("Puta_Name");
			request.remove("BookEnglish");
			request.remove("Book");

			// Update the document with provided fields
			for (Map.Entry<String, Object> entry : request.entrySet()) {
				putasCollection.updateOne(and(eq("Puta_Name", putaName), eq("Book", bookCode)),
						Updates.set(entry.getKey(), entry.getValue()));
			}

			// Retrieve the updated puta document
			Document updatedPuta = putasCollection.find(and(eq("Puta_Name", putaName), eq("Book", bookCode)))
					.projection(Projections.excludeId()).first();

			if (updatedPuta == null) {
				return ResponseEntity.status(HttpStatus.NOT_FOUND)
						.body(new CustomResponse<>(CustomMessage.MESSAGE_FAILURE, "Updated puta not found."));
			}

			// Remove null fields or unnecessary fields
			for (String key : new ArrayList<>(updatedPuta.keySet())) {
				if (updatedPuta.get(key) == null || key.equals("Book") || key.equals("txtCode")
						|| key.equals("photo")) {
					updatedPuta.remove(key);
				}
			}

			// Return the updated puta information
			return ResponseEntity
					.ok(new CustomResponse<>(CustomMessage.MESSAGE_SUCCESS, Collections.singletonList(updatedPuta)));

		} catch (Exception e) {
			return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
					.body(new CustomResponse<>(CustomMessage.MESSAGE_FAILURE, "An error occurred: " + e.getMessage()));
		}
	}

	@PostMapping("/getMushaInfoByBookName")
	public ResponseEntity<CustomResponse<List<Document>>> getMushaInfoByBookName(
			@RequestBody Map<String, String> request) {
		try {
			String drugName = request.get("Drug_Name");
			String bookEnglish = request.get("BookEnglish");

			// Get the m_books collection
			MongoCollection<Document> booksCollection = mongoTemplate.getCollection("m_books");

			// Find the book document based on BookEnglish
			Document bookDocument = booksCollection.find(eq("BookEnglish", bookEnglish))
					.projection(Projections.excludeId()).first();
			if (bookDocument == null) {
				CustomResponse<List<Document>> response = new CustomResponse<>();
				response.setMessage(CustomMessage.MESSAGE_FAILURE);
				response.setData(Collections.emptyList());
				return new ResponseEntity<>(response, HttpStatus.NOT_FOUND);
			}

			String bookCode = bookDocument.getString("BookCode");

			// Get the m_drugs collection
			MongoCollection<Document> drugsCollection = mongoTemplate.getCollection("m_mushas");

			// Find the drug document based on Drug_Name and Book
			Document drugDocument = drugsCollection.find(and(eq("Musha_Name", drugName), eq("Book", bookCode)))
					.projection(Projections.excludeId()).first();
			if (drugDocument == null) {
				CustomResponse<List<Document>> response = new CustomResponse<>();
				response.setMessage(CustomMessage.MESSAGE_FAILURE);
				response.setData(Collections.emptyList());
				return new ResponseEntity<>(response, HttpStatus.NOT_FOUND);
			}

			// Filter out fields with null values and specified fields
			for (String key : new ArrayList<>(drugDocument.keySet())) {
				if (drugDocument.get(key) == null || key.equals("Book") || key.equals("txtCode") || key.equals("Photo")
						|| key.equals("Check")) {
					drugDocument.remove(key);
				}
			}

			// Create a custom response object with the drug document and a success message
			CustomResponse<List<Document>> response = new CustomResponse<>();
			response.setMessage(CustomMessage.MESSAGE_SUCCESS);
			response.setData(Collections.singletonList(drugDocument));
			return new ResponseEntity<>(response, HttpStatus.OK);
		} catch (Exception e) {
			return new ResponseEntity<>(HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}

	@PutMapping("/updateMushaInfo")
	public ResponseEntity<?> updateMushaInfo(@RequestBody Map<String, Object> request) {
		try {
			String mushaName = (String) request.get("Musha_Name");
			String bookEnglish = (String) request.get("BookEnglish");

			if (mushaName == null || bookEnglish == null) {
				return ResponseEntity.badRequest().body("Musha_Name and BookEnglish are required fields.");
			}

			// Get the m_books collection
			MongoCollection<Document> booksCollection = mongoTemplate.getCollection("m_books");
			Document bookDocument = booksCollection.find(eq("BookEnglish", bookEnglish)).first();
			if (bookDocument == null) {
				return ResponseEntity.status(HttpStatus.NOT_FOUND)
						.body(new CustomResponse<>(CustomMessage.MESSAGE_FAILURE, "Book not found."));
			}

			String bookCode = bookDocument.getString("BookCode");

			// Get the m_mushas collection
			MongoCollection<Document> mushasCollection = mongoTemplate.getCollection("m_mushas");

			// Find the existing musha document
			Document existingMusha = mushasCollection.find(and(eq("Musha_Name", mushaName), eq("Book", bookCode)))
					.first();
			if (existingMusha == null) {
				return ResponseEntity.status(HttpStatus.NOT_FOUND)
						.body(new CustomResponse<>(CustomMessage.MESSAGE_FAILURE, "Musha not found."));
			}

			// Remove identifier fields from the request (don't update these fields)
			request.remove("Musha_Name");
			request.remove("BookEnglish");
			request.remove("Book");

			// Update the document with provided fields
			for (Map.Entry<String, Object> entry : request.entrySet()) {
				mushasCollection.updateOne(and(eq("Musha_Name", mushaName), eq("Book", bookCode)),
						Updates.set(entry.getKey(), entry.getValue()));
			}

			// Retrieve the updated musha document
			Document updatedMusha = mushasCollection.find(and(eq("Musha_Name", mushaName), eq("Book", bookCode)))
					.projection(Projections.excludeId()).first();

			if (updatedMusha == null) {
				return ResponseEntity.status(HttpStatus.NOT_FOUND)
						.body(new CustomResponse<>(CustomMessage.MESSAGE_FAILURE, "Updated musha not found."));
			}

			// Remove null fields or unnecessary fields
			for (String key : new ArrayList<>(updatedMusha.keySet())) {
				if (updatedMusha.get(key) == null || key.equals("Book") || key.equals("txtCode") || key.equals("Photo")
						|| key.equals("Check")) {
					updatedMusha.remove(key);
				}
			}

			// Return the updated musha information
			return ResponseEntity
					.ok(new CustomResponse<>(CustomMessage.MESSAGE_SUCCESS, Collections.singletonList(updatedMusha)));

		} catch (Exception e) {
			return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
					.body(new CustomResponse<>(CustomMessage.MESSAGE_FAILURE, "An error occurred: " + e.getMessage()));
		}
	}

	@PostMapping("/getKoshthiInfoByBookName")
	public ResponseEntity<CustomResponse<List<Document>>> getKoshthiInfoByBookName(
			@RequestBody Map<String, String> request) {
		try {
			String drugName = request.get("Drug_Name");
			String bookEnglish = request.get("BookEnglish");

			// Get the m_books collection
			MongoCollection<Document> booksCollection = mongoTemplate.getCollection("m_koshthis");

			// Find the book document based on BookEnglish
			Document bookDocument = booksCollection.find(eq("BookEnglish", bookEnglish))
					.projection(Projections.excludeId()).first();
			if (bookDocument == null) {
				CustomResponse<List<Document>> response = new CustomResponse<>();
				response.setMessage(CustomMessage.MESSAGE_FAILURE);
				response.setData(Collections.emptyList());
				return new ResponseEntity<>(response, HttpStatus.NOT_FOUND);
			}

			String bookCode = bookDocument.getString("BookCode");

			// Get the m_drugs collection
			MongoCollection<Document> drugsCollection = mongoTemplate.getCollection("m_koshthis");

			// Find the drug document based on Drug_Name and Book
			Document drugDocument = drugsCollection.find(and(eq("Koshthi_Name", drugName), eq("Book", bookCode)))
					.projection(Projections.excludeId()).first();

			if (drugDocument == null) {
				CustomResponse<List<Document>> response = new CustomResponse<>();
				response.setMessage(CustomMessage.MESSAGE_FAILURE);
				response.setData(Collections.emptyList());
				return new ResponseEntity<>(response, HttpStatus.NOT_FOUND);
			}

			// Filter out fields with null values and specified fields
			for (String key : new ArrayList<>(drugDocument.keySet())) {
				if (drugDocument.get(key) == null || key.equals("Book") || key.equals("txtCode")) {
					drugDocument.remove(key);
				}
			}

			// Create a custom response object with the drug document and a success message
			CustomResponse<List<Document>> response = new CustomResponse<>();
			response.setMessage(CustomMessage.MESSAGE_SUCCESS);
			response.setData(Collections.singletonList(drugDocument));
			return new ResponseEntity<>(response, HttpStatus.OK);
		} catch (Exception e) {
			return new ResponseEntity<>(HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}

	@PutMapping("/updateKoshthiInfo")
	public ResponseEntity<?> updateKoshthiInfo(@RequestBody Map<String, Object> request) {
		try {
			String koshthiName = (String) request.get("Koshthi_Name");
			String bookEnglish = (String) request.get("BookEnglish");

			if (koshthiName == null || bookEnglish == null) {
				return ResponseEntity.badRequest().body("Koshthi_Name and BookEnglish are required fields.");
			}

			// Get the m_books collection
			MongoCollection<Document> booksCollection = mongoTemplate.getCollection("m_books");
			Document bookDocument = booksCollection.find(eq("BookEnglish", bookEnglish)).first();
			if (bookDocument == null) {
				return ResponseEntity.status(HttpStatus.NOT_FOUND)
						.body(new CustomResponse<>(CustomMessage.MESSAGE_FAILURE, "Book not found."));
			}

			String bookCode = bookDocument.getString("BookCode");

			// Get the m_koshthis collection
			MongoCollection<Document> koshthisCollection = mongoTemplate.getCollection("m_koshthis");

			// Find the existing koshthi document
			Document existingKoshthi = koshthisCollection
					.find(and(eq("Koshthi_Name", koshthiName), eq("Book", bookCode))).first();
			if (existingKoshthi == null) {
				return ResponseEntity.status(HttpStatus.NOT_FOUND)
						.body(new CustomResponse<>(CustomMessage.MESSAGE_FAILURE, "Koshthi not found."));
			}

			// Remove identifier fields from the request (don't update these fields)
			request.remove("Koshthi_Name");
			request.remove("BookEnglish");
			request.remove("Book");

			// Update the document with provided fields
			for (Map.Entry<String, Object> entry : request.entrySet()) {
				koshthisCollection.updateOne(and(eq("Koshthi_Name", koshthiName), eq("Book", bookCode)),
						Updates.set(entry.getKey(), entry.getValue()));
			}

			// Retrieve the updated koshthi document just like in the
			// getKoshthiInfoByBookName method
			Document updatedKoshthi = koshthisCollection
					.find(and(eq("Koshthi_Name", koshthiName), eq("Book", bookCode)))
					.projection(Projections.excludeId()).first();

			if (updatedKoshthi == null) {
				return ResponseEntity.status(HttpStatus.NOT_FOUND)
						.body(new CustomResponse<>(CustomMessage.MESSAGE_FAILURE, "Updated Koshthi not found."));
			}

			// Remove null fields or unnecessary fields
			for (String key : new ArrayList<>(updatedKoshthi.keySet())) {
				if (updatedKoshthi.get(key) == null || key.equals("Book") || key.equals("txtCode")) {
					updatedKoshthi.remove(key);
				}
			}

			// Return the updated koshthi information
			return ResponseEntity
					.ok(new CustomResponse<>(CustomMessage.MESSAGE_SUCCESS, Collections.singletonList(updatedKoshthi)));

		} catch (Exception e) {
			return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
					.body(new CustomResponse<>(CustomMessage.MESSAGE_FAILURE, "An error occurred: " + e.getMessage()));
		}
	}

}