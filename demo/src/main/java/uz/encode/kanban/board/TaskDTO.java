package uz.encode.kanban.board;

public record TaskDTO(Long id, String title, String description, int position, Long assignedId, String assignedUsername) {
    
}
