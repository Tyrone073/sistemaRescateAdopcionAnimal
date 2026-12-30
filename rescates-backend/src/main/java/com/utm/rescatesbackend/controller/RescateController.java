package com.utm.rescatesbackend.controller;

import com.utm.rescatesbackend.model.Rescate;
import com.utm.rescatesbackend.repository.RescateRepository;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

/** Controlador REST que expone los endpoints CRUD para la gestion de rescates */
@RestController
@RequestMapping("/api/rescates")
@CrossOrigin(origins = "*")
public class RescateController {

    private final RescateRepository rescateRepository;

    // Inyeccion de dependencias por constructor
    public RescateController(RescateRepository rescateRepository) {
        this.rescateRepository = rescateRepository;
    }

    // Lista todos los rescates registrados (200 OK)
    @GetMapping
    public ResponseEntity<List<Rescate>> listarTodos() {
        return ResponseEntity.ok(rescateRepository.findAll());
    }

    // Obtiene un rescate por su ID (200 OK o 404 Not Found)
    @GetMapping("/{id}")
    public ResponseEntity<Rescate> obtenerPorId(@PathVariable Long id) {
        return rescateRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    // Crea un nuevo rescate validado (201 Created)
    @PostMapping
    public ResponseEntity<Rescate> crear(@Valid @RequestBody Rescate rescate) {
        rescate.setId(null);
        Rescate guardado = rescateRepository.save(rescate);
        return ResponseEntity.status(HttpStatus.CREATED).body(guardado);
    }

    // Actualiza todos los campos de un rescate existente (200 OK o 404 Not Found)
    @PutMapping("/{id}")
    public ResponseEntity<Rescate> actualizar(@PathVariable Long id,
                                              @Valid @RequestBody Rescate datosActualizados) {
        return rescateRepository.findById(id)
                .map(existente -> {
                    existente.setTitulo(datosActualizados.getTitulo());
                    existente.setDescripcion(datosActualizados.getDescripcion());
                    existente.setCategoria(datosActualizados.getCategoria());
                    existente.setUrgencia(datosActualizados.getUrgencia());
                    existente.setEstado(datosActualizados.getEstado());
                    return ResponseEntity.ok(rescateRepository.save(existente));
                })
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    // Elimina un rescate por su ID (204 No Content o 404 Not Found)
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable Long id) {
        if (!rescateRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        rescateRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
