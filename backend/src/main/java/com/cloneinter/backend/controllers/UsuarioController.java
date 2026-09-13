package com.cloneinter.backend.controllers;

import com.cloneinter.backend.dto.request.CriarChaveDTO;
import com.cloneinter.backend.dto.response.UserResponseDTO;
import com.cloneinter.backend.models.Chave;
import com.cloneinter.backend.models.Usuario;
import com.cloneinter.backend.services.ChaveService;
import com.cloneinter.backend.services.UsuarioService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;


@RestController
@RequestMapping("/me")
@RequiredArgsConstructor
@CrossOrigin
public class UsuarioController {
    private final UsuarioService usuarioService;
    private final ChaveService chaveService;

    @GetMapping
    public ResponseEntity<UserResponseDTO> obterDados(Authentication authentication) {
        Usuario auth2usuario = (Usuario) authentication.getPrincipal();
        UserResponseDTO dto = usuarioService.usuarioParaDTO(auth2usuario);
        return ResponseEntity.ok(dto);
    }

    @PostMapping("chaves/criar")
    public ResponseEntity<Void> criarChave(@RequestBody CriarChaveDTO dto, Authentication authentication) {
        Usuario usuario = (Usuario) authentication.getPrincipal();
        chaveService.criarChavePorDtoUser(dto, usuario);
        return ResponseEntity.status(HttpStatus.CREATED).build();
    }
}
