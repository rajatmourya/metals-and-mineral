package com.example.metalsminerals;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.event.ContextRefreshedEvent;
import org.springframework.context.event.EventListener;

@SpringBootApplication
public class MetalsAndMineralsApplication {
	public static void main(String[] args) {
		SpringApplication.run(MetalsAndMineralsApplication.class, args);
	}

	@EventListener
	public void onApplicationReady(ContextRefreshedEvent event) {
		System.out.println("Tradition Medicin : Metals and Minerals");
	}
}