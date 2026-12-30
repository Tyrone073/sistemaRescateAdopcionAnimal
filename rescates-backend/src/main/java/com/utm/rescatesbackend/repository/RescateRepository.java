package com.utm.rescatesbackend.repository;

import com.utm.rescatesbackend.model.Rescate;
import org.springframework.data.jpa.repository.JpaRepository;

/** Repositorio JPA para las operaciones CRUD sobre la entidad Rescate */
public interface RescateRepository extends JpaRepository<Rescate, Long> {
}
