package com.example.metalsminerals.glossary.repository;

import com.example.metalsminerals.glossary.model.MGlossary;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface MGlossaryRepository extends MongoRepository<MGlossary, String> {
    // We’ll use MongoTemplate for custom queries, so no changes needed here
}
