package uz.encode.kanban.board;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.stereotype.Service;

import uz.encode.kanban.user.User;
import uz.encode.kanban.user.UserRepository;

@Service
public class BoardService {
    
    @Autowired
    private BoardRepository boardRepository;

    @Autowired
    private UserRepository userRepository;

    public Board createBoard(String name, String username) {
        User user = userRepository.findByUsername(username).orElseThrow();

        Board board = new Board();
        board.setName(name);
        board.setOwner(user);

        return boardRepository.save(board);
    }

    public List<Board> myBoards(String username) {
        return boardRepository.findByOwnerUsername(username);
    }

    public void deleteBoard(Long id) {
        boardRepository.deleteById(id);
    }

    public Board updateBoard(Long id, String name) {
        Board board = boardRepository.findById(id).orElseThrow();
        board.setName(name);
        return boardRepository.save(board);
    }

}
