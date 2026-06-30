package br.edu.utfpr.pb.pw44s.server.repository;

import br.edu.utfpr.pb.pw44s.server.model.Pedido;
import br.edu.utfpr.pb.pw44s.server.model.StatusPedido;
import br.edu.utfpr.pb.pw44s.server.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface PedidoRepository extends JpaRepository<Pedido,Long> {

    List<Pedido> findByUser(User user);
    List<Pedido> findByStatus(StatusPedido status);
    List<Pedido> findByUserAndStatus(User user, StatusPedido status);
    long countByStatus(StatusPedido status);
}
