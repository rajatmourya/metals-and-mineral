package com.example.metalsminerals.glossary.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "m_glossary")
public class MGlossary {

    @Id
    private String id;

    private String alphabet;
    private String definition;
    private String details; // assuming you have this field for fullTextSearch

    // Getters and Setters
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getAlphabet() { return alphabet; }
    public void setAlphabet(String alphabet) { this.alphabet = alphabet; }

    public String getDefinition() { return definition; }
    public void setDefinition(String definition) { this.definition = definition; }

    public String getDetails() { return details; }
    public void setDetails(String details) { this.details = details; }
}
