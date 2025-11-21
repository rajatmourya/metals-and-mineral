package com.example.metalsminerals.customresponse;

public class CustomResponse<T> {
	private String message;
	private Object data; // Change the data type to Object

	// Default constructor
	public CustomResponse() {
	}

	// Constructor with message and data
	public CustomResponse(String message, Object data) {
		this.message = message;
		this.data = data;
	}

	// Getter for message
	public String getMessage() {
		return message;
	}

	// Setter for message
	public void setMessage(String message) {
		this.message = message;
	}

	// Getter for data
	public Object getData() {
		return data;
	}

	// Setter for data
	public void setData(Object data) {
		this.data = data;
	}
}
