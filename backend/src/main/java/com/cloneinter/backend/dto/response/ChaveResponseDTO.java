package com.cloneinter.backend.dto.response;

import com.cloneinter.backend.models.TiposChaves;

public record ChaveResponseDTO(
        TiposChaves tipo,
        String chave
) {
}
