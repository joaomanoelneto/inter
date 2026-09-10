package com.cloneinter.backend.controllers;

import com.cloneinter.backend.dto.request.LoginRequestDTO;
import com.cloneinter.backend.dto.request.SignupRequestDTO;
import com.cloneinter.backend.dto.response.TokenResponseDTO;
import com.cloneinter.backend.models.Usuario;
import com.cloneinter.backend.services.UsuarioService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
@CrossOrigin
@RequiredArgsConstructor
public class AuthController {
    private final UsuarioService usuarioService;

    @PostMapping("/login")
    public ResponseEntity<TokenResponseDTO> login(@RequestBody @Valid LoginRequestDTO loginDTO) {
        String token = usuarioService.loginPorDTO(loginDTO);
        return ResponseEntity.ok().body(new TokenResponseDTO(token));
    }

    @PostMapping("/signup")
    public ResponseEntity<Void> signup(@RequestBody @Valid SignupRequestDTO signupDTO) {
        Usuario usuario = usuarioService.signupPorDTO(signupDTO);
        return ResponseEntity.status(HttpStatus.CREATED).build();
    }
}
