package br.edu.utfpr.pb.pw44s.server.security.dto;

import br.edu.utfpr.pb.pw44s.server.model.User;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.security.core.GrantedAuthority;

import java.util.HashSet;
import java.util.Set;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class UserResponseDTO {

    private Long id;
    private String displayName;
    private String username;
    private String email;
    private Boolean ativo;
    private Set<AuthorityResponseDTO> authorities;

    public UserResponseDTO(User user) {
        this.id = user.getId();
        this.displayName = user.getDisplayName();
        this.username = user.getUsername();
        this.email = user.getEmail();
        this.ativo = user.getAtivo();
        this.authorities = new HashSet<>();

        for (GrantedAuthority authority : user.getAuthorities()) {
            authorities.add(new AuthorityResponseDTO(authority.getAuthority()));
        }
    }
}