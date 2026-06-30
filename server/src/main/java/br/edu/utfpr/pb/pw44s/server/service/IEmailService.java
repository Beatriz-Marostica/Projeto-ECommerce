package br.edu.utfpr.pb.pw44s.server.service;

import br.edu.utfpr.pb.pw44s.server.model.Pedido;

public interface IEmailService {

    void enviarEmailStatusPedido(Pedido pedido);

}