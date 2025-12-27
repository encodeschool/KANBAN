package uz.encode.kanban.board;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
@Table(name = "columns")
public class Column {
    
    @Id
    @GeneratedValue
    private Long id;

    private String title;
    private int position;

    @ManyToOne
    private Board board;

    @OneToMany(mappedBy = "column", cascade = CascadeType.ALL)
    @JsonIgnore
    private List<Task> tasks;

}
