package com.garras.garras.controller;

import com.garras.garras.entity.Tipo;
import com.garras.garras.service.TipoService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/tipos")
public class TipoController {

    private final TipoService tipoService;

    public TipoController(TipoService tipoService) {
        this.tipoService = tipoService;
    }

    @PostMapping
    public ResponseEntity<Tipo> crearTipo(@RequestBody Tipo tipo) {
        Tipo nuevoTipo = tipoService.crearTipo(tipo);
        return ResponseEntity.ok(nuevoTipo);
    }

    @GetMapping
    public ResponseEntity<List<Tipo>> listarTipos() {
        return ResponseEntity.ok(tipoService.listarTipos());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Tipo> obtenerTipo(@PathVariable Integer id) {
        Optional<Tipo> tipo = tipoService.buscarPorId(id);
        return tipo.map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}")
    public ResponseEntity<Tipo> actualizarTipo(@PathVariable Integer id, @RequestBody Tipo tipo) {
        try {
            Tipo tipoActualizado = tipoService.actualizarTipo(id, tipo);
            return ResponseEntity.ok(tipoActualizado);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminarTipo(@PathVariable Integer id) {
        tipoService.eliminarTipo(id);
        return ResponseEntity.noContent().build();
    }
}