package uz.encode.kanban.board;

import java.util.List;

public class BoardMapper {
    public static ColumnDTO toColumnDTO(Column column) {
        return new ColumnDTO(
            column.getId(),
            column.getTitle(),
            column.getPosition(),
            toTaskDTOs(column.getTasks())
        );
    }

    public static List<ColumnDTO> toColumnDTOs(List<Column> columns) {
        return columns.stream()
                        .map(BoardMapper::toColumnDTO)
                        .toList();
    }

    public static List<TaskDTO> toTaskDTOs(List<Task> tasks) {
        if (tasks == null) return List.of();

        return tasks.stream()
                    .map(BoardMapper::toTaskDTO)
                    .toList();
    }

    public static TaskDTO toTaskDTO(Task task) {
        return new TaskDTO(
            task.getId(),
            task.getTitle(),
            task.getDescription(),
            task.getPosition(),
            task.getAssignee() != null ? task.getAssignee().getId() : null,
            task.getAssignee() != null ? task.getAssignee().getUsername() : null
        );
    }
}
