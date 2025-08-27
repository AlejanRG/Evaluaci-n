package com.garras.garras.service;

import com.garras.garras.repository.UsuarioRepository;
import org.springframework.stereotype.Service;

@Service
public class InicioDeSesionService {

    private final UsuarioRepository usuarioRepository;

    public InicioDeSesionService(UsuarioRepository usuarioRepository) {
        this.usuarioRepository = usuarioRepository;
    }

    public boolean login(String usuario, String pass){
        return usuarioRepository.findByUsuarioAndPass(usuario, pass).isPresent();
    }
}
