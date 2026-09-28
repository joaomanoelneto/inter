package com.cloneinter.backend.services;

import com.cloneinter.backend.dto.request.LoginRequestDTO;
import com.cloneinter.backend.dto.request.PayRequestDTO;
import com.cloneinter.backend.dto.request.SignupRequestDTO;
import com.cloneinter.backend.dto.response.ChaveResponseDTO;
import com.cloneinter.backend.dto.response.UserResponseDTO;
import com.cloneinter.backend.models.TipoUsuarioEnum;
import com.cloneinter.backend.models.Usuario;
import com.cloneinter.backend.repositories.UsuarioRepository;
import com.cloneinter.backend.security.TokenService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Objects;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class UsuarioService {
    private final AuthenticationManager authenticationManager;
    private final UsuarioRepository repository;
    private final TokenService tokenService;
    private final PasswordEncoder passwordEncoder;
    private final ChaveService chaveService;


    public String loginPorDTO(LoginRequestDTO loginDTO) {
        UsernamePasswordAuthenticationToken usernamePass = new UsernamePasswordAuthenticationToken(loginDTO.username(), loginDTO.senha());
        Authentication auth = authenticationManager.authenticate(usernamePass);
        String token = tokenService.gerarToken((Usuario) auth.getPrincipal());
        return token;
    }

    public Usuario signupPorDTO(SignupRequestDTO signupDTO) {
        if (!Objects.equals(signupDTO.senha(), signupDTO.confirmar())) {
            throw new BadCredentialsException("As senhas não são iguais!");
        }
        if (repository.findByUsername(signupDTO.username()).isPresent()) {
            throw new BadCredentialsException("Já possui usuario com este username!");
        }
        String hashPass = passwordEncoder.encode(signupDTO.senha());
        Usuario usuario = new Usuario();
        usuario.setUsername(signupDTO.username());
        usuario.setPassword(hashPass);
        usuario.setTipo(TipoUsuarioEnum.user);
        usuario.setNome(signupDTO.nome());
        usuario.setSaldo(0.0);
        return repository.save(usuario);
    }

    public Usuario buscarPorUsername(String username) {
        return repository.findByUsername(username)
                .orElseThrow(() -> new IllegalArgumentException("Nome de usuario não encontrado"));
    }

    public UserResponseDTO usuarioParaDTO(Usuario usuario) {
        return new UserResponseDTO(
                usuario.getUsername(),
                usuario.getSaldo(),
                usuario.getChaves().stream().map(chave -> new ChaveResponseDTO(chave.getTipo(), chave.getChave())).toList()
        );
    }

    public Usuario buscarPorChave(String chave) {
        return repository.findByChaves(chave)
                .orElseThrow(() -> new IllegalArgumentException("Nenhum usuario encontrado!"));
    }
    public void atualizar(Usuario usuario) {
        repository.save(usuario);
    }

    public void pagarPorDto(PayRequestDTO dto, Usuario remetente) {
        Usuario usuario = chaveService.obterUsuarioPorChave(dto.chave());
        if (remetente.getSaldo() < dto.valor()) {
            throw new IllegalArgumentException("Saldo insuficiente");
        }
        remetente.setSaldo(remetente.getSaldo() - dto.valor());
        usuario.setSaldo(usuario.getSaldo() + dto.valor());
        repository.save(remetente);
        repository.save(usuario);
    }
}
