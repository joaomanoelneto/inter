package com.cloneinter.backend.dto.request;

import jakarta.validation.constraints.NotNull;

public record LoginRequestDTO(
        @NotNull
        String username,
        @NotNull
        String senha
) {
}
