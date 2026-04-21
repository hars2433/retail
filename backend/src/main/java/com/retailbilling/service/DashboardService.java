package com.retailbilling.service;

import com.retailbilling.dto.DashboardResponse;
import com.retailbilling.repository.CustomerRepository;
import com.retailbilling.repository.OrderRepository;
import com.retailbilling.repository.ProductRepository;
import java.math.BigDecimal;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional(readOnly = true)
public class DashboardService {
    private final ProductRepository productRepository;
    private final CustomerRepository customerRepository;
    private final OrderRepository orderRepository;

    public DashboardService(ProductRepository productRepository, CustomerRepository customerRepository, OrderRepository orderRepository) {
        this.productRepository = productRepository;
        this.customerRepository = customerRepository;
        this.orderRepository = orderRepository;
    }

    public DashboardResponse summary() {
        BigDecimal revenue = orderRepository.findAll().stream()
                .map(order -> order.getTotalAmount() == null ? BigDecimal.ZERO : order.getTotalAmount())
                .reduce(BigDecimal.ZERO, BigDecimal::add);
        return new DashboardResponse(productRepository.count(), customerRepository.count(), orderRepository.count(), revenue);
    }
}
