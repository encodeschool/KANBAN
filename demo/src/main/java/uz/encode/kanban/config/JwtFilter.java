package uz.encode.kanban.config;

import java.io.IOException;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import uz.encode.kanban.auth.JwtUtils;
import uz.encode.kanban.user.User;
import uz.encode.kanban.user.UserRepository;
import uz.encode.kanban.user.UserService;

@Component
public class JwtFilter extends OncePerRequestFilter {

    @Autowired
    private JwtUtils jwtUtil;

    @Autowired
    private UserService userService;

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain) throws ServletException, IOException {
            String header = request.getHeader("Authorization");
            String jwt = null;
            String username = null;

            if (header != null && header.startsWith("Bearer ")) {
                jwt = header.substring(7);

                try {
                    username = jwtUtil.extractUsername(jwt);
                } catch (Exception e) {
                    System.out.println("Expection " + e);
                }

                if (username != null && SecurityContextHolder.getContext().getAuthentication() == null) {
                    var userdetails = userService.loadUserByUsername(username);

                    if (jwtUtil.validateJwtToken(jwt)) {
                        var authToken = new UsernamePasswordAuthenticationToken(userdetails, null, userdetails.getAuthorities());

                        authToken.setDetails(new WebAuthenticationDetailsSource().buildDetails(request));

                        SecurityContextHolder.getContext().setAuthentication(authToken);
                    }
                }

            }
        filterChain.doFilter(request, response);
    }
    
}
