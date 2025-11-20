package com.auth.DTO;

public class RegisterRequest {
    private String username;
    private String password;

    public void setUsername(String U){
        this.username= U;
    }
    public String getUsername(){
        return this.username;
    }
     public void setPassword(String password){
        this.password= password;
    }
    public String getPassword(){
        return this.password;
    }
}

