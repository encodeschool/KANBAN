package uz.encode.kanban.config;

import java.util.Map;

import org.jspecify.annotations.Nullable;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.server.ServerHttpRequest;
import org.springframework.http.server.ServerHttpResponse;
import org.springframework.stereotype.Component;
import org.springframework.web.socket.WebSocketHandler;
import org.springframework.web.socket.server.HandshakeInterceptor;

import uz.encode.kanban.auth.JwtUtils;
import uz.encode.kanban.user.User;
import uz.encode.kanban.user.UserRepository;

@Component
public class JwtHandshakeInterception implements HandshakeInterceptor {

    @Autowired
    private JwtUtils jwtUtils;
    
    @Autowired
    private UserRepository userRepository;

    @Override
    public void afterHandshake(ServerHttpRequest request, ServerHttpResponse response, WebSocketHandler wsHandler,
            Exception exception) {
        
    }

    @Override
    public boolean beforeHandshake(ServerHttpRequest request, ServerHttpResponse response, WebSocketHandler wsHandler,
            Map<String, Object> attributes) throws Exception {
        String auth = request.getHeaders().getFirst("Authorization");

        if (auth != null && auth.startsWith("Bearer ")) {
            String token = auth.substring(7);
            String username = jwtUtils.extractUsername(token);

            User user = userRepository.findByUsername(username).orElse(null);
            if (user != null) {
                attributes.put("username", username);
                return true;
            }
        }

        return false;
    }
    
}
