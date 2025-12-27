package uz.encode.kanban.board;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.stereotype.Controller;

import uz.encode.kanban.config.SocketEventType;
import uz.encode.kanban.config.SocketMessage;

@Controller
public class KanbanSocketController {
    
    @Autowired
    private TaskService taskService;

    @Autowired
    private KanbanSocketService socketService;

    @MessageMapping("/task/move")
    public void moveTask(TaskMoveRequest request) {
        Task updated = taskService.moveTask(request.getTaskId(), request.getTargetColumnId(), request.getPosition());

        socketService.sendBoardUpdate(request.getBoardId(),new SocketMessage(SocketEventType.TASK_MOVED, updated));
    }

}
