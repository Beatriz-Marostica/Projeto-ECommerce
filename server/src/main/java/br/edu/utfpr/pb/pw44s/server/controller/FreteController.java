package br.edu.utfpr.pb.pw44s.server.controller;

import br.edu.utfpr.pb.pw44s.server.dto.frete.FreteRequest;
import br.edu.utfpr.pb.pw44s.server.dto.frete.FreteResponse;
import br.edu.utfpr.pb.pw44s.server.dto.frete.ItemFreteDTO;
import br.edu.utfpr.pb.pw44s.server.dto.frete.OpcaoFreteDTO;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Collections;
import java.util.List;

@RestController
@RequestMapping("/api/frete")
@CrossOrigin(origins = "http://localhost:5173")
public class FreteController {

    @PostMapping("/cotar")
    public ResponseEntity<?> cotarFrete(@RequestBody FreteRequest request) {

        if (request.getCepDestino() == null || request.getCepDestino().isBlank()
                || request.getItens() == null || request.getItens().isEmpty()) {
            return ResponseEntity.badRequest().body("Dados inválidos para cálculo de frete");
        }

        int quantidadeTotal = request.getItens().stream()
                .map(ItemFreteDTO::getQuantidade)
                .filter(q -> q != null)
                .mapToInt(Integer::intValue)
                .sum();

        double base = 19.9;
        double adicionalPorItem = 1.5;
        double valor = base + quantidadeTotal * adicionalPorItem;

        OpcaoFreteDTO opcao = new OpcaoFreteDTO(
                "Frete padrão",
                5,
                Math.round(valor * 100.0) / 100.0
        );

        List<OpcaoFreteDTO> opcoes = Collections.singletonList(opcao);
        FreteResponse response = new FreteResponse(request.getCepDestino(), opcoes);

        return ResponseEntity.ok(response);
    }
}
