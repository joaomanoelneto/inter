package com.cloneinter.backend.dto.request;

import jakarta.validation.constraints.NotNull;

public record SignupRequestDTO(
        @NotNull
        String username,
        @NotNull
        String senha,
        @NotNull
        String confirmar
) {
}
