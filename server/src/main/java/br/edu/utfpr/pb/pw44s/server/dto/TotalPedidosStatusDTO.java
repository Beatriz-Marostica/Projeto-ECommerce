package br.edu.utfpr.pb.pw44s.server.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class TotalPedidosStatusDTO {

    private long aguardandoPagamento;
    private long pago;
    private long cancelado;
    private long emTransporte;
    private long concluido;
}