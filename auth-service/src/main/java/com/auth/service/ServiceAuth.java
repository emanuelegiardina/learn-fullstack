package com.auth.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.auth.model.User;
import com.auth.repository.RepositoryAuth;

@Service
public class ServiceAuth {
	 @Autowired
     private RepositoryAuth userRepository;


	public boolean login(String username, String password) {

    User user = userRepository.findByUsername(username);

    if (user == null) {
        return false;
    }
    // test password 
   // System.out.println(" Password nel DB = " + user.getPassword());
   // System.out.println(" Password ricevuta = " + password);

    boolean match = user.getPassword().equals(password);

    //System.out.println("Risultato confronto password = " + match);

    return match;
}

    public boolean register(String username, String password) {
        if (userRepository.findByUsername(username) != null) {
            return false;  // username già esistente
        }

        User u = new User();
        u.setUsername(username);
        u.setPassword(password);
        userRepository.save(u);

        return true;
    }
	
}
