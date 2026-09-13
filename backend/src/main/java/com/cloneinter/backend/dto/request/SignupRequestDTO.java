package com.cloneinter.backend.dto.request;

import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;

public record SignupRequestDTO(
        @NotEmpty
        String username,
        @NotEmpty
        String nome,
        @NotEmpty
        String senha,
        @NotEmpty
        String confirmar
) {
}