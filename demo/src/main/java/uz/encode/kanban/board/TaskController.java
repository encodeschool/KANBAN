package uz.encode.kanban.board;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/tasks")
public class TaskController {
    
    @Autowired
    private TaskService taskService;

    @PostMapping
    public TaskDTO create(@RequestParam Long columnId, @RequestParam String title, @RequestParam int position) {
        return BoardMapper.toTaskDTO(
            taskService.createTask(columnId, title, position)
        );
    }

    @PutMapping("/move")
    public TaskDTO move(@RequestParam Long taskId, @RequestParam Long columnId, @RequestParam int position) {
        return BoardMapper.toTaskDTO(
            taskService.moveTask(taskId, columnId, position)
        );
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        taskService.deleteTask(id);
    }
    
    @PutMapping("/{id}")
    public TaskDTO update(@PathVariable Long id, @RequestParam String title, @RequestParam(required = false) String description) {
        return BoardMapper.toTaskDTO(taskService.updateTask(id, title, description));
    }

}
