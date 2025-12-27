package uz.encode.kanban.board;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToOne;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import uz.encode.kanban.user.User;

@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
public class Task {
    
    @Id
    @GeneratedValue
    private Long id;

    private String title;
    private String description;
    private int position;

    @ManyToOne
    @JsonIgnore
    private Column column;

    @ManyToOne
    private User assignee;

}
