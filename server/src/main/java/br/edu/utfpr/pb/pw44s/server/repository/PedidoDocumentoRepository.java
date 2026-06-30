package br.edu.utfpr.pb.pw44s.server.repository;

import br.edu.utfpr.pb.pw44s.server.model.PedidoDocumento;
import br.edu.utfpr.pb.pw44s.server.model.TipoPedidoDocumento;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface PedidoDocumentoRepository extends JpaRepository<PedidoDocumento, Long> {

    List<PedidoDocumento> findByPedidoIdOrderByDataUploadDesc(Long pedidoId);

    boolean existsByPedidoIdAndTipo(Long pedidoId, TipoPedidoDocumento tipo);
}