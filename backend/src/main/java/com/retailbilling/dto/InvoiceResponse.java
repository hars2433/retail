package com.retailbilling.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public record InvoiceResponse(Long id, Long orderId, LocalDateTime invoiceDate, BigDecimal amount) {
}
