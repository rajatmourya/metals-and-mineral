package com.example.metalsminerals.redirect;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.RequestMapping;

@Controller
//@CrossOrigin(origins = "http://localhost:3000")
//@CrossOrigin(origins = "http://192.168.1.140:3000")
public class HomeController {
	@RequestMapping(value = "/**/{[path:[^\\.]*}")
	public String redirect() {
		return "forward:/";
	}
}
