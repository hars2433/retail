package com.retailbilling.dto;

import com.retailbilling.entity.OrderStatus;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

public record OrderResponse(
        Long id,
        Long customerId,
        String customerName,
        LocalDateTime orderDate,
        BigDecimal totalAmount,
        OrderStatus status,
        List<OrderItemResponse> items,
        InvoiceResponse invoice
) {
}
