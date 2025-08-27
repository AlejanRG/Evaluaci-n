package com.garras.garras.service;

import com.garras.garras.entity.Tipo;
import com.garras.garras.repository.TipoRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class TipoService {
    private final TipoRepository tipoRepository;

    public TipoService(TipoRepository tipoRepository) {
        this.tipoRepository = tipoRepository;
    }

    public Tipo crearTipo(Tipo tipo) {
        return tipoRepository.save(tipo);
    }

    public List<Tipo> listarTipos() {
        return tipoRepository.findAll();
    }

    public void eliminarTipo(Integer id) {
        tipoRepository.deleteById(id);
    }

    public Optional<Tipo> buscarPorId(Integer id) {
        return tipoRepository.findById(id);
    }

    public Tipo actualizarTipo(Integer id, Tipo tipoAct) {
        Optional<Tipo> tipoOpt = buscarPorId(id);

        if (tipoOpt.isPresent()) {
            Tipo tipo = tipoOpt.get();
            tipo.setCargo(tipoAct.getCargo());
            return tipoRepository.save(tipo);
        } else {
            throw new RuntimeException("Tipo no encontrado con id " + id);
        }
    }
}