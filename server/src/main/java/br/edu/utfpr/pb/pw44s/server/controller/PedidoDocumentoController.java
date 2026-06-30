package br.edu.utfpr.pb.pw44s.server.controller;

import br.edu.utfpr.pb.pw44s.server.dto.PedidoDocumentoDTO;
import br.edu.utfpr.pb.pw44s.server.model.PedidoDocumento;
import br.edu.utfpr.pb.pw44s.server.service.IPedidoDocumentoService;
import org.springframework.core.io.Resource;
import org.springframework.http.ContentDisposition;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.nio.charset.StandardCharsets;
import java.util.List;

@RestController
@RequestMapping("pedidos")
public class PedidoDocumentoController {

    private final IPedidoDocumentoService pedidoDocumentoService;

    public PedidoDocumentoController(IPedidoDocumentoService pedidoDocumentoService) {
        this.pedidoDocumentoService = pedidoDocumentoService;
    }

    @PostMapping(
            value = "/{id}/documentos",
            consumes = MediaType.MULTIPART_FORM_DATA_VALUE
    )
    public ResponseEntity<PedidoDocumentoDTO> upload(
            @PathVariable Long id,
            @RequestParam("arquivo") MultipartFile arquivo
    ) {
        return ResponseEntity.ok(pedidoDocumentoService.upload(id, arquivo));
    }

    @GetMapping("/{id}/documentos")
    public ResponseEntity<List<PedidoDocumentoDTO>> listar(@PathVariable Long id) {
        return ResponseEntity.ok(pedidoDocumentoService.listarPorPedido(id));
    }

    @GetMapping("/documentos/{documentoId}/download")
    public ResponseEntity<Resource> download(@PathVariable Long documentoId) {
        PedidoDocumento documento =
                pedidoDocumentoService.buscarDocumentoPermitido(documentoId);

        Resource arquivo = pedidoDocumentoService.carregarArquivo(documento);

        ContentDisposition contentDisposition = ContentDisposition
                .inline()
                .filename(documento.getNomeOriginal(), StandardCharsets.UTF_8)
                .build();

        return ResponseEntity.ok()
                .contentType(MediaType.APPLICATION_PDF)
                .header(HttpHeaders.CONTENT_DISPOSITION, contentDisposition.toString())
                .body(arquivo);
    }
}