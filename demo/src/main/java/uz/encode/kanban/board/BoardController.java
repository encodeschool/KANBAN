package uz.encode.kanban.board;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;


@RestController
@RequestMapping("/api/boards")
@CrossOrigin(origins = "*")
public class BoardController {
    
    @Autowired
    private BoardService boardService;

    @PostMapping
    public BoardDTO create(@RequestParam String name, Authentication auth) {
        Board board = boardService.createBoard(name, auth.getName());
        return new BoardDTO(board.getId(), board.getName());
    }

    @GetMapping
    public List<BoardDTO> myBoards(Authentication auth) {
        return boardService.myBoards(auth.getName())
                .stream()
                .map(b -> new BoardDTO(b.getId(),b.getName()))
                .toList();
    }

    @PutMapping("/{id}")
    public BoardDTO update(@PathVariable Long id, @RequestParam String name) {
        Board board = boardService.updateBoard(id, name);
        return new BoardDTO(board.getId(), board.getName());
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        boardService.deleteBoard(id);
    }

}
