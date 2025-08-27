package com.garras.garras.service;


import com.garras.garras.entity.Persona;
import com.garras.garras.repository.PersonaRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class PersonaService {
    private final PersonaRepository personaRepository;

    public PersonaService(PersonaRepository personaRepository) {
        this.personaRepository = personaRepository;
    }

    public Persona crearPersona(Persona persona){
        return personaRepository.save(persona);
    }

    public List<Persona> listarPersonas (){
        return personaRepository.findAll();
    }

    public void eliminarPersona (Integer id){
        personaRepository.deleteById(id);
    }

    public Optional<Persona> buscarPorId (Integer id){
        return personaRepository.findById(id);
    }

    public Persona actualizarPersona (Integer id, Persona personaAct){
        Optional<Persona> per = buscarPorId(id);

        if (per.isPresent()){
            Persona persona = per.get();
            persona.setNombre(personaAct.getNombre());
            persona.setApellido(personaAct.getApellido());
            return personaRepository.save(persona);
        } else  {
            throw new RuntimeException("Persona no encontrada con id " + id);
        }
    }

}
