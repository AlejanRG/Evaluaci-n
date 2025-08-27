package com.garras.garras.repository;

import com.garras.garras.entity.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UsuarioRepository extends JpaRepository <Usuario,Integer> {
    Optional<Usuario> findByUsuarioAndPass(String usuario, String pass);
}
