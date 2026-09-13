package com.cloneinter.backend.services;

import com.cloneinter.backend.dto.request.CriarChaveDTO;
import com.cloneinter.backend.models.Chave;
import com.cloneinter.backend.models.Usuario;
import com.cloneinter.backend.repositories.ChaveRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class ChaveService {
    private final ChaveRepository repository;
    private final UsuarioService usuarioService;

    public Usuario obterUsuarioPorChave(String chave) {
        Chave find = repository.findByChave(chave)
                .orElseThrow(() -> new IllegalArgumentException("Chave não encontrada"));
        return find.getUsuario();
    }

    public Chave criarChavePorDtoUser(CriarChaveDTO dto, Usuario usuario) {
        if (repository.findByChave(dto.chave()).isPresent()) {
            throw new IllegalArgumentException("Esta chave já está em uso!");
        }
        Chave chave = new Chave();
        chave.setChave(dto.chave());
        chave.setTipo(dto.tipo());
        chave.setUsuario(usuario);
        usuario.getChaves().add(chave);
        usuarioService.atualizar(usuario);
        return repository.save(chave);
    }
}
