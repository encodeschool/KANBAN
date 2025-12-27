package uz.encode.kanban.board;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ColumnRepository extends JpaRepository<Column, Long> {
    List<Column> findByBoardIdOrderByPosition(Long boardId);
}
