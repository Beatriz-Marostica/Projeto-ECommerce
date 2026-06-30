package br.edu.utfpr.pb.pw44s.server.controller;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@Tag(name = "Autenticação", description = "Endpoint de autenticação da aplicação")
@RestController
@RequestMapping
public class AuthControllerDoc {

    @Operation(
            summary = "Realizar login",
            description = "Endpoint de autenticação interceptado pelo Spring Security. Recebe username e password e retorna um token JWT.",
            responses = {
                    @ApiResponse(
                            responseCode = "200",
                            description = "Login realizado com sucesso",
                            content = @Content(
                                    mediaType = "application/json",
                                    schema = @Schema(example = "{\"token\":\"jwt-token\",\"type\":\"Bearer\",\"user\":{\"id\":1,\"displayName\":\"Administrador\",\"username\":\"admin\",\"ativo\":true,\"authorities\":[{\"id\":1,\"authority\":\"ROLE_ADMIN\"}]}}")
                            )
                    ),
                    @ApiResponse(
                            responseCode = "401",
                            description = "Credenciais inválidas"
                    )
            }
    )
    @PostMapping("/login")
    public void login(
            @io.swagger.v3.oas.annotations.parameters.RequestBody(
                    description = "Credenciais de login",
                    required = true,
                    content = @Content(
                            schema = @Schema(example = "{\"username\":\"admin\",\"password\":\"123456\"}")
                    )
            )
            @org.springframework.web.bind.annotation.RequestBody Object body
    ) {
        throw new IllegalStateException("Este método existe apenas para documentação do Swagger.");
    }
}