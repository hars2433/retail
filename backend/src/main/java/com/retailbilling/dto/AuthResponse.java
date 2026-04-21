package com.retailbilling.dto;

import com.retailbilling.entity.Role;

public record AuthResponse(String token, Long id, String name, String email, Role role) {
}
