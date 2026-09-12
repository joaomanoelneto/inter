package com.cloneinter.backend.controllers;

import com.cloneinter.backend.dto.response.ConfirmInfosResponseDTO;
import com.cloneinter.backend.dto.response.UserResponseDTO;
import com.cloneinter.backend.models.Usuario;
import com.cloneinter.backend.services.UsuarioService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;


@RestController
@RequestMapping("/me")
@RequiredArgsConstructor
@CrossOrigin
public class UsuarioController {
    private final UsuarioService usuarioService;

    @GetMapping
    public ResponseEntity<UserResponseDTO> obterDados(Authentication authentication) {
        Usuario auth2usuario = (Usuario) authentication.getPrincipal();
        UserResponseDTO dto = usuarioService.usuarioParaDTO(auth2usuario);
        return ResponseEntity.ok(dto);
    }
}
