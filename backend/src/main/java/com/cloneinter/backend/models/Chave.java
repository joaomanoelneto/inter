package com.cloneinter.backend.models;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.UUID;

@Entity
@Table(name = "chaves")
@Getter
@Setter
@NoArgsConstructor
public class Chave {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "usuario_id")
    private Usuario usuario;
    private String chave;
    @Enumerated(EnumType.STRING)
    private TiposChaves tipo;
}
