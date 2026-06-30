package br.edu.utfpr.pb.pw44s.server.dto;

import br.edu.utfpr.pb.pw44s.server.model.TipoPedidoDocumento;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class PedidoDocumentoDTO {

    private Long id;
    private Long pedidoId;
    private String nomeOriginal;
    private String contentType;
    private Long tamanho;
    private LocalDateTime dataUpload;
    private TipoPedidoDocumento tipo;
}