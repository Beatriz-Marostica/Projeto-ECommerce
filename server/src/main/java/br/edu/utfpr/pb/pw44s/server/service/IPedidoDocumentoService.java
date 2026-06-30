package br.edu.utfpr.pb.pw44s.server.service;

import br.edu.utfpr.pb.pw44s.server.dto.PedidoDocumentoDTO;
import br.edu.utfpr.pb.pw44s.server.model.PedidoDocumento;
import org.springframework.core.io.Resource;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

public interface IPedidoDocumentoService {

    PedidoDocumentoDTO upload(Long pedidoId, MultipartFile arquivo);

    PedidoDocumentoDTO uploadNotaFiscal(Long pedidoId, MultipartFile arquivo);

    List<PedidoDocumentoDTO> listarPorPedido(Long pedidoId);

    PedidoDocumento buscarDocumentoPermitido(Long documentoId);

    Resource carregarArquivo(PedidoDocumento documento);
}