package br.edu.utfpr.pb.pw44s.server.service.impl;

import br.edu.utfpr.pb.pw44s.server.model.Pedido;
import br.edu.utfpr.pb.pw44s.server.model.StatusPedido;
import br.edu.utfpr.pb.pw44s.server.model.User;
import br.edu.utfpr.pb.pw44s.server.service.IEmailService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailServiceImpl implements IEmailService {

    private static final Logger logger = LoggerFactory.getLogger(EmailServiceImpl.class);

    private final JavaMailSender mailSender;

    @Value("${spring.mail.username}")
    private String remetente;

    public EmailServiceImpl(JavaMailSender mailSender) {
        this.mailSender = mailSender;
    }

    @Override
    public void enviarEmailStatusPedido(Pedido pedido) {

        try {
            User cliente = pedido.getUser();


            if (cliente == null || cliente.getEmail() == null || cliente.getEmail().isBlank()) {
                logger.warn("Pedido {} não possui e-mail de cliente para notificação.", pedido.getId());
                return;
            }

            SimpleMailMessage mensagem = new SimpleMailMessage();
            mensagem.setFrom(remetente);
            mensagem.setTo(cliente.getEmail());
            mensagem.setSubject("Atualização do pedido #" + pedido.getId());
            mensagem.setText(montarTextoStatusPedido(pedido));
            mailSender.send(mensagem);

            logger.info(
                    "E-mail enviado com sucesso para {} sobre o pedido {}.",
                    cliente.getEmail(),
                    pedido.getId()
            );

        } catch (Exception e) {
            e.printStackTrace();

            logger.error(
                    "Erro ao enviar e-mail de atualização do pedido {}",
                    pedido.getId(),
                    e
            );
        }
    }

    private String montarTextoStatusPedido(Pedido pedido) {
        return """
                Olá, %s!

                O status do seu pedido #%d foi atualizado.

                Novo status: %s

                Obrigado por comprar conosco!

                Atenciosamente,
                Equipe do sistema
                """.formatted(
                pedido.getUser().getDisplayName(),
                pedido.getId(),
                formatarStatus(pedido.getStatus())
        );
    }

    private String formatarStatus(StatusPedido status) {
        if (status == null) {
            return "Não informado";
        }

        return switch (status) {
            case AGUARDANDO_PAGAMENTO -> "Aguardando pagamento";
            case PAGO -> "Pago";
            case CANCELADO -> "Cancelado";
            case EM_TRANSPORTE -> "Em transporte";
            case CONCLUIDO -> "Concluído";
        };
    }
}