package br.edu.utfpr.pb.pw44s.server.dto.frete;

public class OpcaoFreteDTO {

    private String nome;
    private Integer prazoEmDias;
    private Double valor;

    public OpcaoFreteDTO() {
    }

    public OpcaoFreteDTO(String nome, Integer prazoEmDias, Double valor) {
        this.nome = nome;
        this.prazoEmDias = prazoEmDias;
        this.valor = valor;
    }

    public String getNome() {
        return nome;
    }

    public void setNome(String nome) {
        this.nome = nome;
    }

    public Integer getPrazoEmDias() {
        return prazoEmDias;
    }

    public void setPrazoEmDias(Integer prazoEmDias) {
        this.prazoEmDias = prazoEmDias;
    }

    public Double getValor() {
        return valor;
    }

    public void setValor(Double valor) {
        this.valor = valor;
    }
}
