package com.example.metalsminerals.search;

import org.bson.Document;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.data.mongodb.core.query.Criteria;
import org.springframework.data.mongodb.core.query.Query;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.metalsminerals.customresponse.CustomMessage;
import com.example.metalsminerals.customresponse.CustomResponse;
import com.mongodb.client.FindIterable;
import com.mongodb.client.MongoCollection;
import com.mongodb.client.model.Sorts;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.List;
import java.util.Map;
import java.util.Set;

@RestController
@RequestMapping("/search")
//@CrossOrigin(origins = "http://localhost:3000")
//@CrossOrigin(origins = "http://192.168.1.140:3000")
public class MSearchController {

	@Autowired
	private MongoTemplate mongoTemplate;

	@PostMapping("/getFieldNamesByCategory")
	public ResponseEntity<CustomResponse<List<String>>> getFieldNamesByCategory(
			@RequestBody Map<String, String> request) {
		CustomResponse<List<String>> response = new CustomResponse<>();
		List<String> fieldNamesList = new ArrayList<>();
		try {
			String category = request.get("category");
			if (category == null || category.isEmpty()) {
				response.setMessage(CustomMessage.MESSAGE_FAILURE);
				response.setData(fieldNamesList); // Return empty list
				return new ResponseEntity<>(response, HttpStatus.BAD_REQUEST);
			}

			// Get the collection name based on the category
			String collectionName = getCategoryCollectionName(category);

			// Define the fields to exclude for each collection
			List<String> excludeFields = getExcludeFields(collectionName);

			// Retrieve all field names from the collection
			Document document = mongoTemplate.getCollection(collectionName).find().limit(1).iterator().next();

			// Filter out the excluded fields and fields with null values
			Set<String> fieldNames = document.keySet();
			fieldNames.removeAll(excludeFields);
			fieldNames.removeIf(fieldName -> document.get(fieldName) == null);

			// Convert the set of field names to a list, excluding the _id field
			for (String fieldName : fieldNames) {
				if (!fieldName.equals("_id")) {
					fieldNamesList.add(fieldName);
				}
			}

			response.setMessage(CustomMessage.MESSAGE_SUCCESS);
			response.setData(fieldNamesList);
			return new ResponseEntity<>(response, HttpStatus.OK);
		} catch (Exception e) {
			response.setMessage(CustomMessage.MESSAGE_FAILURE);
			response.setData(fieldNamesList); // Return empty list
			return new ResponseEntity<>(response, HttpStatus.BAD_REQUEST);
		}
	}

	private String getCategoryCollectionName(String category) {
		switch (category) {
		case "Drugs":
			return "m_drugs";
		case "Yantra":
			return "m_yantras";
		case "Puta":
			return "m_putas";
		case "Koshthi":
			return "m_koshthis";
		case "Musha":
			return "m_mushas";
		default:
			throw new IllegalArgumentException("Invalid category: " + category);
		}
	}

	private List<String> getExcludeFields(String collectionName) {
		switch (collectionName) {
		case "m_drugs":
			return Arrays.asList("Drug_Name", "Book", "Text_Code");
		case "m_yantras":
			return Arrays.asList("Book", "txtcode", "checked", "Photo");
		case "m_putas":
			return Arrays.asList("Book", "txtCode", "photo");
		case "m_koshthis":
			return Arrays.asList("Book", "txtCode");
		case "m_mushas":
			return Arrays.asList("Book", "txtCode", "Photo", "Check");
		default:
			return new ArrayList<>();
		}
	}

//	@PostMapping("/getCategoryListByFieldName")
//	public ResponseEntity<CustomResponse<List<String>>> getCategoryListByFieldName(
//			@RequestBody Map<String, String> request) {
//		CustomResponse<List<String>> response = new CustomResponse<>();
//		try {
//			String category = request.get("category");
//			String fieldName = request.get("FieldName");
//
//			if (category == null || category.isEmpty() || fieldName == null || fieldName.isEmpty()) {
//				response.setMessage(CustomMessage.MESSAGE_FAILURE);
//				response.setData(Collections.emptyList());
//				return new ResponseEntity<>(response, HttpStatus.BAD_REQUEST);
//			}
//
//			String collectionName;
//			String fieldToInclude;
//			switch (category) {
//			case "Drugs":
//				collectionName = "m_drugs";
//				fieldToInclude = "Drug_Name";
//				break;
//			case "Yantra":
//				collectionName = "m_yantras";
//				fieldToInclude = "Yantra_Name";
//				break;
//			case "Musha":
//				collectionName = "m_mushas";
//				fieldToInclude = "Musha_Name";
//				break;
//			case "Koshthi":
//				collectionName = "m_koshthis";
//				fieldToInclude = "Koshthi_Name";
//				break;
//			case "Puta":
//				collectionName = "m_putas";
//				fieldToInclude = "Puta_Name";
//				break;
//			default:
//				response.setMessage(CustomMessage.MESSAGE_FAILURE);
//				response.setData(Collections.emptyList());
//				return new ResponseEntity<>(response, HttpStatus.BAD_REQUEST);
//			}
//
//			Query query = new Query(Criteria.where(fieldName).ne(null));
//			query.fields().include(fieldToInclude);
//
//			List<String> fieldValues = mongoTemplate.findDistinct(query, fieldToInclude, collectionName, String.class);
//
//			if (fieldValues.isEmpty()) {
//				response.setMessage(CustomMessage.MESSAGE_FAILURE);
//				response.setData(Collections.emptyList());
//				return new ResponseEntity<>(response, HttpStatus.NOT_FOUND);
//			} else {
//				response.setMessage(CustomMessage.MESSAGE_SUCCESS);
//				response.setData(fieldValues);
//				return new ResponseEntity<>(response, HttpStatus.OK);
//			}
//		} catch (Exception e) {
//			response.setMessage(CustomMessage.MESSAGE_FAILURE);
//			response.setData(Collections.emptyList());
//			return new ResponseEntity<>(response, HttpStatus.INTERNAL_SERVER_ERROR);
//		}
//	}

	@PostMapping("/getCategoryListByFieldName")
	public ResponseEntity<CustomResponse<List<Map<String, String>>>> getCategoryListByFieldName(
			@RequestBody Map<String, String> request) {
		CustomResponse<List<Map<String, String>>> response = new CustomResponse<>();
		try {
			String category = request.get("category");
			String fieldName = request.get("FieldName");

			if (category == null || category.isEmpty() || fieldName == null || fieldName.isEmpty()) {
				response.setMessage(CustomMessage.MESSAGE_FAILURE);
				response.setData(Collections.emptyList());
				return new ResponseEntity<>(response, HttpStatus.BAD_REQUEST);
			}

			String collectionName;
			String fieldToInclude;
			String keyName = "Drug_Name"; // Set the key name to "Drug_Name"
			switch (category) {
			case "Drugs":
				collectionName = "m_drugs";
				fieldToInclude = "Drug_Name";
				break;
			case "Puta":
				collectionName = "m_putas";
				fieldToInclude = "Puta_Name";
				break;
			case "Koshthi":
				collectionName = "m_koshthis";
				fieldToInclude = "Koshthi_Name";
				break;
			case "Yantra":
				collectionName = "m_yantras";
				fieldToInclude = "Yantra_Name";
				break;
			case "Musha":
				collectionName = "m_mushas";
				fieldToInclude = "Musha_Name";
				break;
			default:
				response.setMessage(CustomMessage.MESSAGE_FAILURE);
				response.setData(Collections.emptyList());
				return new ResponseEntity<>(response, HttpStatus.BAD_REQUEST);
			}

			Query query = new Query(Criteria.where(fieldName).ne(null));
			query.fields().include(fieldToInclude);

			List<String> entityNames = mongoTemplate.findDistinct(query, fieldToInclude, collectionName, String.class);
			List<Map<String, String>> resultData = new ArrayList<>();

			if (!entityNames.isEmpty()) {
				for (String entityName : entityNames) {
					Query infoQuery = new Query(Criteria.where(fieldToInclude).is(entityName));
					infoQuery.fields().include(fieldToInclude).include("English").exclude("_id");
					Map<String, String> entityInfo = mongoTemplate.findOne(infoQuery, Map.class,
							collectionName + "_info");
					if (entityInfo != null) {
						// Change the key name to "Drug_Name"
						entityInfo.put("Drug_Name", entityInfo.remove(fieldToInclude));
						resultData.add(entityInfo);
					}
				}
				response.setMessage(CustomMessage.MESSAGE_SUCCESS);
				response.setData(resultData);
				return new ResponseEntity<>(response, HttpStatus.OK);
			} else {
				response.setMessage(CustomMessage.MESSAGE_FAILURE);
				response.setData(Collections.emptyList());
				return new ResponseEntity<>(response, HttpStatus.NOT_FOUND);
			}
		} catch (Exception e) {
			response.setMessage(CustomMessage.MESSAGE_FAILURE);
			response.setData(Collections.emptyList());
			return new ResponseEntity<>(response, HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}

//	@PostMapping("/getCategoryListByFieldName")
//	public ResponseEntity<CustomResponse<List<String>>> getCategoryListByFieldName(
//			@RequestBody Map<String, String> request) {
//		CustomResponse<List<String>> response = new CustomResponse<>();
//		try {
//			String fieldName = request.get("FieldName");
//			if (fieldName == null || fieldName.isEmpty()) {
//				response.setMessage(CustomMessage.MESSAGE_FAILURE);
//				response.setData(Collections.emptyList());
//				return new ResponseEntity<>(response, HttpStatus.BAD_REQUEST);
//			}
//			Query query = new Query(Criteria.where(fieldName).ne(null));
//			query.fields().include("Koshthi_Name");
//
//			List<String> drugNames = mongoTemplate.findDistinct(query, "Koshthi_Name", "m_koshthis", String.class);
//
//			if (drugNames.isEmpty()) {
//				response.setMessage(CustomMessage.MESSAGE_FAILURE);
//				response.setData(Collections.emptyList());
//				return new ResponseEntity<>(response, HttpStatus.NOT_FOUND);
//			} else {
//				response.setMessage(CustomMessage.MESSAGE_SUCCESS);
//				response.setData(drugNames);
//				return new ResponseEntity<>(response, HttpStatus.OK);
//			}
//		} catch (Exception e) {
//			response.setMessage(CustomMessage.MESSAGE_FAILURE);
//			response.setData(Collections.emptyList());
//			return new ResponseEntity<>(response, HttpStatus.INTERNAL_SERVER_ERROR);
//		}
//	}

	@PostMapping("/getBookNamesByDrugName")
	public ResponseEntity<CustomResponse<List<String>>> getBookNamesByDrugName(
			@RequestBody Map<String, String> requestBody) {
		CustomResponse<List<String>> response = new CustomResponse<>();
		try {
			String drugName = requestBody.get("Drug_Name");
			String fieldName = requestBody.get("Field_Name");

			// If Drug_Name is empty or null, return a bad request
			if (drugName == null || drugName.isEmpty()) {
				response.setMessage("Drug name is required");
				response.setData(Collections.emptyList());
				return ResponseEntity.badRequest().body(response);
			}

			// Query to find drug documents by drug name
			MongoCollection<Document> drugsCollection = mongoTemplate.getCollection("m_drugs");
			FindIterable<Document> drugDocuments;
			if (fieldName != null && !fieldName.isEmpty()) {
				// If Field_Name is provided, filter documents where the field value is not null
				drugDocuments = drugsCollection
						.find(new Document("Drug_Name", drugName).append(fieldName, new Document("$ne", null)));
			} else {
				// If Field_Name is not provided, fetch all documents
				drugDocuments = drugsCollection.find(new Document("Drug_Name", drugName));
			}

			List<String> bookCodes = new ArrayList<>();
			for (Document drugDocument : drugDocuments) {
				String bookCode = drugDocument.getString("Book");
				if (bookCode != null && !bookCode.isEmpty()) {
					bookCodes.add(bookCode);
				}
			}

			// If no books are found
			if (bookCodes.isEmpty()) {
				response.setMessage(CustomMessage.MESSAGE_FAILURE);
				response.setData(Collections.emptyList());
				return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);
			}

			// Query to find book names by book codes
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

			// If no book names are found
			if (bookNames.isEmpty()) {
				response.setMessage(CustomMessage.MESSAGE_FAILURE);
				response.setData(Collections.emptyList());
				return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);
			}

			response.setMessage(CustomMessage.MESSAGE_SUCCESS);
			response.setData(bookNames);
			return ResponseEntity.ok().body(response);
		} catch (Exception e) {
			response.setMessage(CustomMessage.MESSAGE_FAILURE);
			response.setData(Collections.emptyList());
			return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
		}
	}

	@PostMapping("/getBookNamesByYantraName")
	public ResponseEntity<CustomResponse<List<String>>> getBookNamesByYantraName(
			@RequestBody Map<String, String> requestBody) {
		CustomResponse<List<String>> response = new CustomResponse<>();
		try {
			String drugName = requestBody.get("Drug_Name");
			String fieldName = requestBody.get("Field_Name");

			// If Drug_Name is empty or null, return a bad request
			if (drugName == null || drugName.isEmpty()) {
				response.setMessage("Drug name is required");
				response.setData(Collections.emptyList());
				return new ResponseEntity<>(response, HttpStatus.BAD_REQUEST);
			}

			// Query to find Yantra documents by drug name
			MongoCollection<Document> yantrasCollection = mongoTemplate.getCollection("m_yantras");
			FindIterable<Document> yantraDocuments;
			if (fieldName != null && !fieldName.isEmpty()) {
				// If Field_Name is provided, filter documents where the field value is not null
				yantraDocuments = yantrasCollection
						.find(new Document("Yantra_Name", drugName).append(fieldName, new Document("$ne", null)));
			} else {
				// If Field_Name is not provided, fetch all documents
				yantraDocuments = yantrasCollection.find(new Document("Yantra_Name", drugName));
			}

			List<String> bookCodes = new ArrayList<>();
			for (Document yantraDocument : yantraDocuments) {
				String bookCode = yantraDocument.getString("Book");
				if (bookCode != null && !bookCode.isEmpty()) {
					bookCodes.add(bookCode);
				}
			}

			// If no books are found
			if (bookCodes.isEmpty()) {
				response.setMessage(CustomMessage.MESSAGE_FAILURE);
				response.setData(Collections.emptyList());
				return new ResponseEntity<>(response, HttpStatus.NOT_FOUND);
			}

			// Query to find book names by book codes
			MongoCollection<Document> booksCollection = mongoTemplate.getCollection("m_books");
			FindIterable<Document> bookDocuments = booksCollection
					.find(new Document("BookCode", new Document("$in", bookCodes)))
					.sort(Sorts.ascending("BookEnglish"));

			List<String> bookNames = new ArrayList<>();
			for (Document bookDocument : bookDocuments) {
				String bookName = bookDocument.getString("BookEnglish");
				if (bookName != null && !bookName.isEmpty()) {
					bookNames.add(bookName);
				}
			}

			// If no book names are found
			if (bookNames.isEmpty()) {
				response.setMessage(CustomMessage.MESSAGE_FAILURE);
				response.setData(Collections.emptyList());
				return new ResponseEntity<>(response, HttpStatus.NOT_FOUND);
			}

			response.setMessage(CustomMessage.MESSAGE_SUCCESS);
			response.setData(bookNames);
			return ResponseEntity.ok().body(response);
		} catch (Exception e) {
			response.setMessage(CustomMessage.MESSAGE_FAILURE);
			response.setData(Collections.emptyList());
			return new ResponseEntity<>(response, HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}

	@PostMapping("/getBookNamesByPutaName")
	public ResponseEntity<CustomResponse<List<String>>> getBookNamesByPutaName(
			@RequestBody Map<String, String> requestBody) {
		CustomResponse<List<String>> response = new CustomResponse<>();
		try {
			String putaName = requestBody.get("Drug_Name");
			String fieldName = requestBody.get("Field_Name");

			// If Puta_Name is empty or null, return a bad request
			if (putaName == null || putaName.isEmpty()) {
				response.setMessage("Puta name is required");
				response.setData(Collections.emptyList());
				return ResponseEntity.badRequest().body(response);
			}

			// Query to find puta documents by puta name
			MongoCollection<Document> putasCollection = mongoTemplate.getCollection("m_putas");
			FindIterable<Document> putaDocuments;
			if (fieldName != null && !fieldName.isEmpty()) {
				// If Field_Name is provided, filter documents where the field value is not null
				putaDocuments = putasCollection
						.find(new Document("Puta_Name", putaName).append(fieldName, new Document("$ne", null)));
			} else {
				// If Field_Name is not provided, fetch all documents
				putaDocuments = putasCollection.find(new Document("Puta_Name", putaName));
			}

			List<String> bookCodes = new ArrayList<>();
			for (Document putaDocument : putaDocuments) {
				String bookCode = putaDocument.getString("Book");
				if (bookCode != null && !bookCode.isEmpty()) {
					bookCodes.add(bookCode);
				}
			}

			// If no books are found
			if (bookCodes.isEmpty()) {
				response.setMessage(CustomMessage.MESSAGE_FAILURE);
				response.setData(Collections.emptyList());
				return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);
			}

			// Query to find book names by book codes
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

			// If no book names are found
			if (bookNames.isEmpty()) {
				response.setMessage(CustomMessage.MESSAGE_FAILURE);
				response.setData(Collections.emptyList());
				return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);
			}

			response.setMessage(CustomMessage.MESSAGE_SUCCESS);
			response.setData(bookNames);
			return ResponseEntity.ok().body(response);
		} catch (Exception e) {
			response.setMessage(CustomMessage.MESSAGE_FAILURE);
			response.setData(Collections.emptyList());
			return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
		}
	}

	@PostMapping("/getBookNamesByMushaName")
	public ResponseEntity<CustomResponse<List<String>>> getBookNamesByMushaName(
			@RequestBody Map<String, String> requestBody) {
		CustomResponse<List<String>> response = new CustomResponse<>();
		try {
			String mushaName = requestBody.get("Drug_Name");
			String fieldName = requestBody.get("Field_Name");

			// If Musha_Name is empty or null, return a bad request
			if (mushaName == null || mushaName.isEmpty()) {
				response.setMessage("Musha name is required");
				response.setData(Collections.emptyList());
				return ResponseEntity.badRequest().body(response);
			}

			// Query to find musha documents by musha name
			MongoCollection<Document> mushasCollection = mongoTemplate.getCollection("m_mushas");
			FindIterable<Document> mushaDocuments;
			if (fieldName != null && !fieldName.isEmpty()) {
				// If Field_Name is provided, filter documents where the field value is not null
				mushaDocuments = mushasCollection
						.find(new Document("Musha_Name", mushaName).append(fieldName, new Document("$ne", null)));
			} else {
				// If Field_Name is not provided, fetch all documents
				mushaDocuments = mushasCollection.find(new Document("Musha_Name", mushaName));
			}

			List<String> bookCodes = new ArrayList<>();
			for (Document mushaDocument : mushaDocuments) {
				String bookCode = mushaDocument.getString("Book");
				if (bookCode != null && !bookCode.isEmpty()) {
					bookCodes.add(bookCode);
				}
			}

			// If no books are found
			if (bookCodes.isEmpty()) {
				response.setMessage(CustomMessage.MESSAGE_FAILURE);
				response.setData(Collections.emptyList());
				return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);
			}

			// Query to find book names by book codes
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

			// If no book names are found
			if (bookNames.isEmpty()) {
				response.setMessage(CustomMessage.MESSAGE_FAILURE);
				response.setData(Collections.emptyList());
				return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);
			}

			response.setMessage(CustomMessage.MESSAGE_SUCCESS);
			response.setData(bookNames);
			return ResponseEntity.ok().body(response);
		} catch (Exception e) {
			response.setMessage(CustomMessage.MESSAGE_FAILURE);
			response.setData(Collections.emptyList());
			return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
		}
	}
	
	@PostMapping("/getBookNamesByKoshthiName")
	public ResponseEntity<CustomResponse<List<String>>> getBookNamesByKoshthiName(
	        @RequestBody Map<String, String> requestBody) {
	    CustomResponse<List<String>> response = new CustomResponse<>();
	    try {
	        String koshthiName = requestBody.get("Drug_Name");
	        String fieldName = requestBody.get("Field_Name");

	        // If Koshthi_Name is empty or null, return a bad request
	        if (koshthiName == null || koshthiName.isEmpty()) {
	            response.setMessage("Koshthi name is required");
	            response.setData(Collections.emptyList());
	            return ResponseEntity.badRequest().body(response);
	        }

	        // Query to find koshthi documents by koshthi name
	        MongoCollection<Document> koshthisCollection = mongoTemplate.getCollection("m_koshthis");
	        FindIterable<Document> koshthiDocuments;
	        if (fieldName != null && !fieldName.isEmpty()) {
	            // If Field_Name is provided, filter documents where the field value is not null
	            koshthiDocuments = koshthisCollection.find(new Document("Koshthi_Name", koshthiName).append(fieldName, new Document("$ne", null)));
	        } else {
	            // If Field_Name is not provided, fetch all documents
	            koshthiDocuments = koshthisCollection.find(new Document("Koshthi_Name", koshthiName));
	        }

	        List<String> bookCodes = new ArrayList<>();
	        for (Document koshthiDocument : koshthiDocuments) {
	            String bookCode = koshthiDocument.getString("Book");
	            if (bookCode != null && !bookCode.isEmpty()) {
	                bookCodes.add(bookCode);
	            }
	        }

	        // If no books are found
	        if (bookCodes.isEmpty()) {
	            response.setMessage(CustomMessage.MESSAGE_FAILURE);
	            response.setData(Collections.emptyList());
	            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);
	        }

	        // Query to find book names by book codes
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

	        // If no book names are found
	        if (bookNames.isEmpty()) {
	            response.setMessage(CustomMessage.MESSAGE_FAILURE);
	            response.setData(Collections.emptyList());
	            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);
	        }

	        response.setMessage(CustomMessage.MESSAGE_SUCCESS);
	        response.setData(bookNames);
	        return ResponseEntity.ok().body(response);
	    } catch (Exception e) {
	        response.setMessage(CustomMessage.MESSAGE_FAILURE);
	        response.setData(Collections.emptyList());
	        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
	    }
	}

}
