package com.paxon.busbooking.dto;

public class LoginRequest {
    private String email;
    private String password;

    public String getEmail() {
        return email;
    }
    public void setEmail(String email) {
        this.email = email;
    }

    public String getPassword() {
        return password;
    }
    public void setPassword(String password) {
        this.password = password;
    }
    
    // For backward compatibility, also support identifier field
    public String getIdentifier() {
        return email;
    }
    public void setIdentifier(String identifier) {
        this.email = identifier;
    }
}
