package br.edu.utfpr.pb.pw44s.server.controller;

import br.edu.utfpr.pb.pw44s.server.dto.PedidoDTO;
import br.edu.utfpr.pb.pw44s.server.dto.TotalPedidosStatusDTO;
import br.edu.utfpr.pb.pw44s.server.model.Pedido;
import br.edu.utfpr.pb.pw44s.server.model.StatusPedido;
import br.edu.utfpr.pb.pw44s.server.service.ICrudService;
import br.edu.utfpr.pb.pw44s.server.service.impl.PedidoServiceImpl;
import jakarta.validation.Valid;
import org.modelmapper.ModelMapper;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import br.edu.utfpr.pb.pw44s.server.dto.AtualizarStatusPedidoDTO;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("pedidos")
public class PedidoController extends  CrudController<Pedido, PedidoDTO, Long> {

    private final PedidoServiceImpl pedidoService;
    private final ModelMapper modelMapper;

    public PedidoController(PedidoServiceImpl pedidoService, ModelMapper modelMapper) {
        super(Pedido.class, PedidoDTO.class);
        this.pedidoService = pedidoService;
        this.modelMapper = modelMapper;
    }

    @Override
    protected ICrudService<Pedido, Long> getService() {
        return pedidoService;
    }

    @Override
    protected ModelMapper getModelMapper() {
        return modelMapper;
    }

    @Override
    public ResponseEntity<List<PedidoDTO>> findAll() {
        return pedidoService.getPedidosByAuthenticatedUser(null, null, null);
    }

    @GetMapping("/filtro")
    public ResponseEntity<List<PedidoDTO>> findAllByStatus(
            @RequestParam(required = false) StatusPedido status,
            @RequestParam(required = false) String cliente,
            @RequestParam(required = false) LocalDate data
    ) {
        return pedidoService.getPedidosByAuthenticatedUser(status, cliente, data);
    }

    @Override
    @GetMapping("/{id}")
    public ResponseEntity<PedidoDTO> findOne(@PathVariable Long id) {
        PedidoDTO dto = pedidoService.findDTOById(id);
        return ResponseEntity.ok(dto);
    }


    @Override
    public ResponseEntity<PedidoDTO> create(PedidoDTO entity) {
        PedidoDTO savePedidoDTO = pedidoService.SavePedido(entity);
        PedidoDTO pedidoDTO = modelMapper.map(savePedidoDTO, PedidoDTO.class);

        return ResponseEntity.ok(pedidoDTO);
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<PedidoDTO> atualizarStatus(
            @PathVariable Long id,
            @RequestBody @Valid AtualizarStatusPedidoDTO dto
    ) {

        return ResponseEntity.ok(pedidoService.atualizarStatus(id, dto.getStatus()));
    }

    @GetMapping("/total-status")
    public ResponseEntity<TotalPedidosStatusDTO> totalizadoresPorStatus() {
        return ResponseEntity.ok(pedidoService.totalizarPorStatus());
    }

    @PutMapping(
            value = "/{id}/enviar-transporte",
            consumes = MediaType.MULTIPART_FORM_DATA_VALUE
    )
    public ResponseEntity<PedidoDTO> enviarParaTransporte(
            @PathVariable Long id,
            @RequestParam("arquivo") MultipartFile arquivo
    ) {
        return ResponseEntity.ok(pedidoService.enviarParaTransporte(id, arquivo));
    }

}
