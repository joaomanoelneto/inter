package com.cloneinter.backend.dto.request;

import com.cloneinter.backend.models.TiposChaves;
import jakarta.validation.constraints.NotEmpty;

public record CriarChaveDTO(
        @NotEmpty
        String chave,
        @NotEmpty
        TiposChaves tipo
) {
}
