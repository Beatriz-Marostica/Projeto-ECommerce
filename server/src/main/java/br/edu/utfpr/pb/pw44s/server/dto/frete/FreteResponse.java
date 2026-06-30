package br.edu.utfpr.pb.pw44s.server.dto.frete;

import java.util.List;

public class FreteResponse {

    private String cepDestino;
    private List<OpcaoFreteDTO> opcoes;

    public FreteResponse() {
    }

    public FreteResponse(String cepDestino, List<OpcaoFreteDTO> opcoes) {
        this.cepDestino = cepDestino;
        this.opcoes = opcoes;
    }

    public String getCepDestino() {
        return cepDestino;
    }

    public void setCepDestino(String cepDestino) {
        this.cepDestino = cepDestino;
    }

    public List<OpcaoFreteDTO> getOpcoes() {
        return opcoes;
    }

    public void setOpcoes(List<OpcaoFreteDTO> opcoes) {
        this.opcoes = opcoes;
    }
}

