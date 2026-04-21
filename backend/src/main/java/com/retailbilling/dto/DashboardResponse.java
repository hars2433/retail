package com.retailbilling.dto;

import java.math.BigDecimal;

public record DashboardResponse(
        long productCount,
        long customerCount,
        long orderCount,
        BigDecimal revenue
) {
}
