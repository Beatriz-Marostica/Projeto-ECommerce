package br.edu.utfpr.pb.pw44s.server.service.impl;

import br.edu.utfpr.pb.pw44s.server.dto.PedidoDocumentoDTO;
import br.edu.utfpr.pb.pw44s.server.model.Pedido;
import br.edu.utfpr.pb.pw44s.server.model.PedidoDocumento;
import br.edu.utfpr.pb.pw44s.server.model.TipoPedidoDocumento;
import br.edu.utfpr.pb.pw44s.server.repository.PedidoDocumentoRepository;
import br.edu.utfpr.pb.pw44s.server.repository.PedidoRepository;
import br.edu.utfpr.pb.pw44s.server.service.IPedidoDocumentoService;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import java.io.IOException;
import java.io.InputStream;
import java.net.MalformedURLException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
public class PedidoDocumentoServiceImpl implements IPedidoDocumentoService {

    private final PedidoDocumentoRepository pedidoDocumentoRepository;
    private final PedidoRepository pedidoRepository;
    private final Path diretorioUpload;

    public PedidoDocumentoServiceImpl(
            PedidoDocumentoRepository pedidoDocumentoRepository,
            PedidoRepository pedidoRepository,
            @Value("${app.upload.pedidos-documentos-dir:uploads/pedidos-documentos}") String diretorioUpload
    ) {
        this.pedidoDocumentoRepository = pedidoDocumentoRepository;
        this.pedidoRepository = pedidoRepository;
        this.diretorioUpload = Paths.get(diretorioUpload).toAbsolutePath().normalize();
    }

    @Override
    public PedidoDocumentoDTO upload(Long pedidoId, MultipartFile arquivo) {
        return salvarDocumento(pedidoId, arquivo, TipoPedidoDocumento.DOCUMENTO);
    }

    @Override
    public PedidoDocumentoDTO uploadNotaFiscal(Long pedidoId, MultipartFile arquivo) {
        return salvarDocumento(pedidoId, arquivo, TipoPedidoDocumento.NOTA_FISCAL);
    }

    private PedidoDocumentoDTO salvarDocumento(
            Long pedidoId,
            MultipartFile arquivo,
            TipoPedidoDocumento tipo
    ) {
        validarArquivoPdf(arquivo);

        Pedido pedido = pedidoRepository.findById(pedidoId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Pedido não encontrado: " + pedidoId
                ));

        try {
            Files.createDirectories(diretorioUpload);

            String nomeOriginal = StringUtils.cleanPath(
                    arquivo.getOriginalFilename() != null
                            ? arquivo.getOriginalFilename()
                            : "documento.pdf"
            );

            String nomeArquivo = UUID.randomUUID() + ".pdf";
            Path caminhoDestino = diretorioUpload.resolve(nomeArquivo).normalize();

            if (!caminhoDestino.startsWith(diretorioUpload)) {
                throw new ResponseStatusException(
                        HttpStatus.BAD_REQUEST,
                        "Nome de arquivo inválido."
                );
            }

            Files.copy(
                    arquivo.getInputStream(),
                    caminhoDestino,
                    StandardCopyOption.REPLACE_EXISTING
            );

            PedidoDocumento documento = new PedidoDocumento();
            documento.setPedido(pedido);
            documento.setNomeOriginal(nomeOriginal);
            documento.setNomeArquivo(nomeArquivo);
            documento.setCaminhoArquivo(caminhoDestino.toString());
            documento.setContentType("application/pdf");
            documento.setTamanho(arquivo.getSize());
            documento.setDataUpload(LocalDateTime.now());
            documento.setTipo(tipo);

            PedidoDocumento documentoSalvo = pedidoDocumentoRepository.save(documento);

            return toDTO(documentoSalvo);
        } catch (IOException e) {
            throw new ResponseStatusException(
                    HttpStatus.INTERNAL_SERVER_ERROR,
                    "Erro ao salvar arquivo PDF."
            );
        }
    }

    @Override
    public List<PedidoDocumentoDTO> listarPorPedido(Long pedidoId) {
        pedidoRepository.findById(pedidoId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Pedido não encontrado: " + pedidoId
                ));

        return pedidoDocumentoRepository.findByPedidoIdOrderByDataUploadDesc(pedidoId)
                .stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    @Override
    public PedidoDocumento buscarDocumentoPermitido(Long documentoId) {
        return pedidoDocumentoRepository.findById(documentoId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Documento não encontrado: " + documentoId
                ));
    }

    @Override
    public Resource carregarArquivo(PedidoDocumento documento) {
        try {
            Path caminhoArquivo = Paths.get(documento.getCaminhoArquivo())
                    .toAbsolutePath()
                    .normalize();

            Resource resource = new UrlResource(caminhoArquivo.toUri());

            if (!resource.exists() || !resource.isReadable()) {
                throw new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Arquivo não encontrado no servidor."
                );
            }

            return resource;
        } catch (MalformedURLException e) {
            throw new ResponseStatusException(
                    HttpStatus.INTERNAL_SERVER_ERROR,
                    "Erro ao carregar arquivo."
            );
        }
    }

    private void validarArquivoPdf(MultipartFile arquivo) {
        if (arquivo == null || arquivo.isEmpty()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Selecione um arquivo PDF."
            );
        }

        String nomeOriginal = arquivo.getOriginalFilename() != null
                ? arquivo.getOriginalFilename().toLowerCase()
                : "";

        boolean extensaoPdf = nomeOriginal.endsWith(".pdf");
        boolean assinaturaPdf = possuiAssinaturaPdf(arquivo);

        if (!extensaoPdf || !assinaturaPdf) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Apenas arquivos PDF são permitidos."
            );
        }
    }

    private boolean possuiAssinaturaPdf(MultipartFile arquivo) {
        try (InputStream inputStream = arquivo.getInputStream()) {
            byte[] assinatura = inputStream.readNBytes(4);

            return assinatura.length == 4
                    && assinatura[0] == '%'
                    && assinatura[1] == 'P'
                    && assinatura[2] == 'D'
                    && assinatura[3] == 'F';
        } catch (IOException e) {
            return false;
        }
    }

    private PedidoDocumentoDTO toDTO(PedidoDocumento documento) {
        PedidoDocumentoDTO dto = new PedidoDocumentoDTO();

        dto.setId(documento.getId());
        dto.setPedidoId(documento.getPedido().getId());
        dto.setNomeOriginal(documento.getNomeOriginal());
        dto.setContentType(documento.getContentType());
        dto.setTamanho(documento.getTamanho());
        dto.setDataUpload(documento.getDataUpload());
        dto.setTipo(documento.getTipo());

        return dto;
    }
}