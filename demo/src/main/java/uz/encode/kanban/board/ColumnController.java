package uz.encode.kanban.board;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/columns")
public class ColumnController {
    
    @Autowired
    private ColumnService columnService;

    @PostMapping
    public ColumnDTO create(@RequestParam Long boardId, @RequestParam String title, @RequestParam int position) {
        Column column = columnService.createColumn(boardId, title, position);
        return BoardMapper.toColumnDTO(column);
    }

    @PutMapping("/{id}")
    public ColumnDTO update(@PathVariable Long id, @RequestParam String title, @RequestParam int position) {
        return BoardMapper.toColumnDTO(columnService.updateColumn(id, title, position));
    }

    @GetMapping("/board/{boardId}")
    public List<ColumnDTO> columns(@PathVariable Long boardId) {
        return BoardMapper.toColumnDTOs(columnService.getBoardColumns(boardId));
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        columnService.deleteColumn(id);
    }
}
