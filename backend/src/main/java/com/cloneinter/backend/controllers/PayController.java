package com.cloneinter.backend.controllers;

import com.cloneinter.backend.dto.response.NomeResponseDTO;
import com.cloneinter.backend.models.Usuario;
import com.cloneinter.backend.services.ChaveService;
import com.cloneinter.backend.services.UsuarioService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequiredArgsConstructor
@RequestMapping("/pay")
@CrossOrigin
public class PayController {
    private final ChaveService chaveService;
    @GetMapping("obter")
    public ResponseEntity<NomeResponseDTO> obterNomePorChave(@RequestParam String chave) {
        Usuario usuario = chaveService.obterUsuarioPorChave(chave);
        return ResponseEntity.ok(new NomeResponseDTO(usuario.getNome()));
    }
}
