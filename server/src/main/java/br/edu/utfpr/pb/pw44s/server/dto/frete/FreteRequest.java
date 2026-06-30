package br.edu.utfpr.pb.pw44s.server.dto.frete;

import java.util.List;

public class FreteRequest {

    private String cepDestino;
    private List<ItemFreteDTO> itens;

    public String getCepDestino() {
        return cepDestino;
    }

    public void setCepDestino(String cepDestino) {
        this.cepDestino = cepDestino;
    }

    public List<ItemFreteDTO> getItens() {
        return itens;
    }

    public void setItens(List<ItemFreteDTO> itens) {
        this.itens = itens;
    }
}
