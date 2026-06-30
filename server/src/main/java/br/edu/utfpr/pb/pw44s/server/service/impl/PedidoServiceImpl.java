package br.edu.utfpr.pb.pw44s.server.service.impl;

import br.edu.utfpr.pb.pw44s.server.dto.*;
import br.edu.utfpr.pb.pw44s.server.model.*;
import br.edu.utfpr.pb.pw44s.server.repository.ItensDoPedidoRepository;
import br.edu.utfpr.pb.pw44s.server.repository.PedidoRepository;
import br.edu.utfpr.pb.pw44s.server.service.AuthService;
import br.edu.utfpr.pb.pw44s.server.service.IEmailService;
import br.edu.utfpr.pb.pw44s.server.service.IPedidoService;
import br.edu.utfpr.pb.pw44s.server.service.IPedidoDocumentoService;
import org.modelmapper.ModelMapper;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import br.edu.utfpr.pb.pw44s.server.model.StatusPedido;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;


@Service
public class PedidoServiceImpl extends CrudServiceImpl<Pedido, Long> implements IPedidoService {

    private final PedidoRepository pedidoRepository;
    private final ModelMapper modelMapper;
    private final AuthService authService;
    private final ItensDoPedidoRepository itensDoPedidoRepository;
    private final ProdutoServiceImpl produtoService;
    private final IPedidoDocumentoService pedidoDocumentoService;
    private final IEmailService emailService;
    private static final Logger logger = LoggerFactory.getLogger(PedidoServiceImpl.class);

    public PedidoServiceImpl(
            PedidoRepository pedidoRepository,
            ModelMapper modelMapper,
            AuthService authService,
            ItensDoPedidoRepository itensDoPedidoRepository,
            ProdutoServiceImpl produtoService,
            IPedidoDocumentoService pedidoDocumentoService,
            IEmailService emailService
    ) {
        this.pedidoRepository = pedidoRepository;
        this.modelMapper = modelMapper;
        this.authService = authService;
        this.itensDoPedidoRepository = itensDoPedidoRepository;
        this.produtoService = produtoService;
        this.pedidoDocumentoService = pedidoDocumentoService;
        this.emailService = emailService;
    }

    @Override
    protected JpaRepository<Pedido, Long> getRepository() {
        return pedidoRepository;
    }

    @Override
    public PedidoDTO SavePedido(PedidoDTO entity) {
        Pedido pedido;
        if (entity.getId() != null) {
            pedido = pedidoRepository.findById(entity.getId())
                    .orElseThrow(() -> new RuntimeException("Pedido não encontrado: " + entity.getId()));
        } else {
            pedido = new Pedido();
            pedido.setData(LocalDateTime.now());
            pedido.setUser(authService.getAuthenticatedUser());
            pedido.setStatus(StatusPedido.AGUARDANDO_PAGAMENTO);
            pedido = pedidoRepository.save(pedido);
        }

        for (ItensDoPedidoDTO dtoItem : entity.getPedidoItens()) {
            Produto produto = produtoService.findOne(dtoItem.getProduto().getId());

            ItensDoPedido item = itensDoPedidoRepository.findByPedidoIdAndProdutoId(pedido.getId(), produto.getId())
                    .orElse(new ItensDoPedido());

            item.setPedido(pedido);
            item.setProduto(produto);
            item.setPreco(produto.getPreco());
            item.setQuantidade(dtoItem.getQuantidade());

            itensDoPedidoRepository.save(item);
        }
        pedidoRepository.save(pedido);

        Pedido pedidoSalvo = pedidoRepository.save(pedido);
        return toPedidoDTOComItens(pedidoSalvo);
    }

    private PedidoDTO toPedidoDTOComItens(Pedido pedido) {
        PedidoDTO pedidoDTO = modelMapper.map(pedido, PedidoDTO.class);

        List<ItensDoPedido> itensDoPedidos =
                itensDoPedidoRepository.findByPedido_Id(pedido.getId());

        List<ItensDoPedidoDTO> itensDoPedidoDTO = itensDoPedidos.stream()
                .map(item -> {
                    ItensDoPedidoDTO itemDTO = new ItensDoPedidoDTO();
                    itemDTO.setId(item.getId());
                    itemDTO.setPreco(item.getPreco());
                    itemDTO.setQuantidade(item.getQuantidade());
                    itemDTO.setProduto(toProdutoDTO(item.getProduto()));
                    return itemDTO;
                })
                .collect(Collectors.toList());

        pedidoDTO.setPedidoItens(itensDoPedidoDTO);
        return pedidoDTO;
    }

    private ProdutoDTO toProdutoDTO(Produto produto) {
        if (produto == null) {
            return null;
        }

        return modelMapper.map(produto, ProdutoDTO.class);
    }

    public PedidoDTO findDTOById(Long id) {
        Pedido pedido = pedidoRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Pedido não encontrado: " + id
                ));

        return toPedidoDTOComItens(pedido);
    }

    @Override
    public ResponseEntity<List<PedidoDTO>> getPedidosByAuthenticatedUser(
            StatusPedido status,
            String cliente,
            LocalDate data
    ) {
        List<Pedido> pedidosEncontrados;

        if (status != null) {
            pedidosEncontrados = pedidoRepository.findByStatus(status);
        } else {
            pedidosEncontrados = pedidoRepository.findAll();
        }

        if (cliente != null && !cliente.trim().isEmpty()) {
            String clienteFiltro = cliente.trim().toLowerCase();

            pedidosEncontrados = pedidosEncontrados.stream()
                    .filter(pedido -> {
                        String displayName = pedido.getUser().getDisplayName() != null
                                ? pedido.getUser().getDisplayName().toLowerCase()
                                : "";

                        String username = pedido.getUser().getUsername() != null
                                ? pedido.getUser().getUsername().toLowerCase()
                                : "";

                        return displayName.contains(clienteFiltro)
                                || username.contains(clienteFiltro);
                    })
                    .collect(Collectors.toList());
        }

        if (data != null) {
            pedidosEncontrados = pedidosEncontrados.stream()
                    .filter(pedido -> pedido.getData() != null
                            && pedido.getData().toLocalDate().equals(data))
                    .collect(Collectors.toList());
        }

        List<PedidoDTO> pedidos = pedidosEncontrados.stream()
                .map(this::toPedidoDTOComItens)
                .collect(Collectors.toList());

        return ResponseEntity.ok(pedidos);
    }

    @Override
    public PedidoDTO atualizarStatus(Long id, StatusPedido status) {
        if (status == StatusPedido.EM_TRANSPORTE) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Para enviar o pedido para transporte, anexe a nota fiscal em PDF."
            );
        }

        Pedido pedido = pedidoRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Pedido não encontrado: " + id
                ));

        StatusPedido statusAnterior = pedido.getStatus();

        pedido.setStatus(status);

        Pedido pedidoSalvo = pedidoRepository.save(pedido);

        logger.info(
                "Status do pedido {} alterado de {} para {}",
                pedidoSalvo.getId(),
                statusAnterior,
                pedidoSalvo.getStatus()
        );

        emailService.enviarEmailStatusPedido(pedidoSalvo);

        return toPedidoDTOComItens(pedidoSalvo);
    }

    @Override
    @Transactional
    public PedidoDTO enviarParaTransporte(Long id, MultipartFile notaFiscal) {
        Pedido pedido = pedidoRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Pedido não encontrado: " + id
                ));

        pedidoDocumentoService.uploadNotaFiscal(id, notaFiscal);

        pedido.setStatus(StatusPedido.EM_TRANSPORTE);
        Pedido pedidoSalvo = pedidoRepository.save(pedido);
        emailService.enviarEmailStatusPedido(pedidoSalvo);

        return toPedidoDTOComItens(pedidoSalvo);
    }

    public TotalPedidosStatusDTO totalizarPorStatus() {
        TotalPedidosStatusDTO dto = new TotalPedidosStatusDTO();

        dto.setAguardandoPagamento(
                pedidoRepository.countByStatus(StatusPedido.AGUARDANDO_PAGAMENTO)
        );

        dto.setPago(
                pedidoRepository.countByStatus(StatusPedido.PAGO)
        );

        dto.setCancelado(
                pedidoRepository.countByStatus(StatusPedido.CANCELADO)
        );

        dto.setEmTransporte(
                pedidoRepository.countByStatus(StatusPedido.EM_TRANSPORTE)
        );

        dto.setConcluido(
                pedidoRepository.countByStatus(StatusPedido.CONCLUIDO)
        );

        return dto;
    }
}
