package com.cloneinter.backend.controllers;

import com.cloneinter.backend.dto.request.PayRequestDTO;
import com.cloneinter.backend.dto.response.NomeResponseDTO;
import com.cloneinter.backend.models.Usuario;
import com.cloneinter.backend.services.ChaveService;
import com.cloneinter.backend.services.UsuarioService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequiredArgsConstructor
@RequestMapping("/pay")
@CrossOrigin
public class PayController {
    private final ChaveService chaveService;
    private final UsuarioService usuarioService;
    @GetMapping("obter")
    public ResponseEntity<NomeResponseDTO> obterNomePorChave(@RequestParam String chave) {
        Usuario usuario = chaveService.obterUsuarioPorChave(chave);
        return ResponseEntity.ok(new NomeResponseDTO(usuario.getNome()));
    }
    @PostMapping
    public ResponseEntity<Void> enviar(@RequestBody PayRequestDTO dto, Authentication authentication) {
        Usuario remetente = (Usuario) authentication.getPrincipal();
        usuarioService.pagarPorDto(dto, remetente);
        return ResponseEntity.ok().build();
    }
}
