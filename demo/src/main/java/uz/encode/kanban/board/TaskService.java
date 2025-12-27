package uz.encode.kanban.board;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import uz.encode.kanban.config.SocketEventType;
import uz.encode.kanban.config.SocketMessage;
import uz.encode.kanban.user.UserRepository;

@Service
public class TaskService {
    
    @Autowired
    private TaskRepository taskRepository;

    @Autowired
    private ColumnRepository columnRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private KanbanSocketService socketService;

    public Task createTask(Long columnId, String title, int position) {
        Column column = columnRepository.findById(columnId).orElseThrow();

        Task task = new Task();
        task.setTitle(title);
        task.setPosition(position);
        task.setColumn(column);

        Task saved = taskRepository.save(task);

        socketService.sendBoardUpdate(column.getBoard().getId(), new SocketMessage(SocketEventType.TASK_CREATED, saved));
        return saved;
    }

    public Task moveTask(Long taskId, Long columnId, int position) {
        Task task = taskRepository.findById(taskId).orElseThrow();
        Column column = columnRepository.findById(columnId).orElseThrow();

        task.setColumn(column);
        task.setPosition(position);

        return taskRepository.save(task);
    }

    public void deleteTask(Long id) {
        taskRepository.deleteById(id);
    }

    public Task updateTask(Long id, String title, String description) {
        Task task = taskRepository.findById(id).orElseThrow();
        task.setTitle(title);
        task.setDescription(description);
        return taskRepository.save(task);
    }

}
