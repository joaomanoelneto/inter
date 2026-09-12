package com.cloneinter.backend.dto.response;

import java.util.List;

public record UserResponseDTO(
        String username,
        Double saldo,
        List<ChaveResponseDTO> chaves
) {
}
