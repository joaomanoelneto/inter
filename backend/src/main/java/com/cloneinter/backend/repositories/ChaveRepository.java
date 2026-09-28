package com.cloneinter.backend.repositories;

import com.cloneinter.backend.models.Chave;
import jakarta.persistence.LockModeType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;

import java.util.Optional;
import java.util.UUID;

public interface ChaveRepository extends JpaRepository<Chave, UUID> {
    Optional<Chave> findByChave(String chave);

}
