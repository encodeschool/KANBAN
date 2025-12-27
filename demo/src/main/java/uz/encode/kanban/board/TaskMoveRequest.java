package uz.encode.kanban.board;

import lombok.Data;

@Data
public class TaskMoveRequest {
    private Long boardId;
    private Long taskId;
    private Long targetColumnId;
    private int position;
}
