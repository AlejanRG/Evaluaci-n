package com.garras.garras.controller;


import com.garras.garras.service.InicioDeSesionService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/login")
@CrossOrigin(origins = "http://localhost:5173")
public class InicioDeSesionController {
    private final InicioDeSesionService inicioDeSesionService;

    public InicioDeSesionController(InicioDeSesionService inicioDeSesionService) {
        this.inicioDeSesionService = inicioDeSesionService;
    }

    @PostMapping("/login")
    public ResponseEntity login(@RequestParam String usuario, @RequestParam String pass) {
        boolean success = inicioDeSesionService.login(usuario, pass);
        try {
            if (success) {
                return ResponseEntity.ok("Login exitoso");
            } else {
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                        .body("Usuario o contraseña incorrectos");
            }
        } catch (Exception e) {
            System.out.println("Fallo en el incio de sesión");
            return ResponseEntity.internalServerError().body("Fallo servidor");
        }
    }


    }
