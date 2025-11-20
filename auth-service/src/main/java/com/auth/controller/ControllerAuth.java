package com.auth.controller;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
//import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;

import com.auth.DTO.LoginRequest;
import com.auth.DTO.LoginResponse;
import com.auth.DTO.RegisterRequest;

import com.auth.service.ServiceAuth;

@Controller
@RequestMapping("/auth")
public class ControllerAuth {
	   
        @Autowired
	    private ServiceAuth authService;
	   
	    public ControllerAuth(ServiceAuth authService) {
	    	this.authService=authService;
	    }

	  
@PostMapping("/login")
public ResponseEntity<LoginResponse> login(@RequestBody LoginRequest request) {


    boolean ok = authService.login(request.getUsername(), request.getPassword());

    if (ok) {
        return ResponseEntity.ok(
                new LoginResponse(true, "Login OK")
        );
    }

    return ResponseEntity
            .status(HttpStatus.UNAUTHORIZED)
            .body(new LoginResponse(false, "Credenziali errate"));
}

    @PostMapping("/register")
    public ResponseEntity<LoginResponse> register(@RequestBody RegisterRequest req) {
       
        boolean ok = authService.register(req.getUsername(), req.getPassword());

        if (ok) {
            return ResponseEntity.ok(
                new LoginResponse(true, "Registrazione completata")
            );
        }

        return ResponseEntity.status(400).body(
            new LoginResponse(false, "Username già esistente")
        );
    }

}