package uz.encode.kanban.board;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class ColumnService {
    
    @Autowired
    private ColumnRepository columnRepository;

    @Autowired
    private BoardRepository boardRepository;

    public Column createColumn(Long boardId, String title, int position) {
        Board board = boardRepository.findById(boardId).orElseThrow();

        Column column = new Column();
        column.setTitle(title);
        column.setPosition(position);
        column.setBoard(board);

        return columnRepository.save(column);
    }

    public List<Column> getBoardColumns(Long boardId) {
        return columnRepository.findByBoardIdOrderByPosition(boardId);
    }

    public Column updateColumn(Long id, String title, int position) {
        Column col = columnRepository.findById(id).orElseThrow();
        col.setTitle(title);
        col.setPosition(position);
        return columnRepository.save(col);
    }

    public void deleteColumn(Long id) {
        columnRepository.deleteById(id);
    }

}
