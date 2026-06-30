package br.edu.utfpr.pb.pw44s.server.service;


import br.edu.utfpr.pb.pw44s.server.dto.PedidoDTO;
import br.edu.utfpr.pb.pw44s.server.model.Pedido;
import br.edu.utfpr.pb.pw44s.server.model.StatusPedido;
import org.springframework.http.ResponseEntity;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

public interface IPedidoService extends ICrudService<Pedido, Long>{
    PedidoDTO SavePedido(PedidoDTO pedidoDTO);


    ResponseEntity<List<PedidoDTO>> getPedidosByAuthenticatedUser(
            StatusPedido status,
            String cliente,
            java.time.LocalDate data
    );

    PedidoDTO findDTOById(Long id);
    PedidoDTO atualizarStatus(Long id, StatusPedido status);
    PedidoDTO enviarParaTransporte(Long id, MultipartFile notaFiscal);


}
