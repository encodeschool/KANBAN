package uz.encode.kanban.board;

import java.util.List;

public record ColumnDTO(Long id, String title, int position, List<TaskDTO> tasks) {
    
}
