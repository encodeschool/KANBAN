package uz.encode.kanban.user;

import lombok.Data;

@Data
public class RegisterRequest {
    private String username;
    private String password;
}
