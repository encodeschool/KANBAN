package uz.encode.kanban.board;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

import uz.encode.kanban.config.SocketMessage;

@Service
public class KanbanSocketService {
    
    @Autowired
    private SimpMessagingTemplate messagingTemplate;

    public void sendBoardUpdate(Long boardId, SocketMessage message) {
        messagingTemplate.convertAndSend(
            "/topic/board/" + boardId,
            message
        );
    }

}
