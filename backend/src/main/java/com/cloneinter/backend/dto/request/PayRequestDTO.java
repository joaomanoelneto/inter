package com.cloneinter.backend.dto.request;

import jakarta.validation.constraints.NotEmpty;

public record PayRequestDTO(
        @NotEmpty
        String chave,
        @NotEmpty
        Double valor
) {
}
