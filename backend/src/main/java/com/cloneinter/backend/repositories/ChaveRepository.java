package com.cloneinter.backend.repositories;

import com.cloneinter.backend.models.Chave;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;
import java.util.UUID;

public interface ChaveRepository extends JpaRepository<Chave, UUID> {
    Optional<Chave> findByChave(String chave);
}
