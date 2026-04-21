package com.retailbilling.service;

import com.retailbilling.dto.InvoiceResponse;
import com.retailbilling.dto.OrderItemRequest;
import com.retailbilling.dto.OrderItemResponse;
import com.retailbilling.dto.OrderRequest;
import com.retailbilling.dto.OrderResponse;
import com.retailbilling.entity.Customer;
import com.retailbilling.entity.Invoice;
import com.retailbilling.entity.Order;
import com.retailbilling.entity.OrderItem;
import com.retailbilling.entity.OrderStatus;
import com.retailbilling.entity.Product;
import com.retailbilling.exception.BadRequestException;
import com.retailbilling.exception.ResourceNotFoundException;
import com.retailbilling.repository.InvoiceRepository;
import com.retailbilling.repository.OrderRepository;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class OrderService {
    private final OrderRepository orderRepository;
    private final InvoiceRepository invoiceRepository;
    private final CustomerService customerService;
    private final ProductService productService;

    public OrderService(OrderRepository orderRepository, InvoiceRepository invoiceRepository,
                        CustomerService customerService, ProductService productService) {
        this.orderRepository = orderRepository;
        this.invoiceRepository = invoiceRepository;
        this.customerService = customerService;
        this.productService = productService;
    }

    public List<OrderResponse> findAll() {
        return orderRepository.findAll().stream().map(this::toResponse).toList();
    }

    public OrderResponse findById(Long id) {
        return toResponse(getEntity(id));
    }

    @Transactional
    public OrderResponse placeOrder(OrderRequest request) {
        Customer customer = customerService.getEntity(request.customerId());
        Order order = new Order();
        order.setCustomer(customer);
        order.setOrderDate(LocalDateTime.now());
        order.setStatus(OrderStatus.PAID);
        order.setTotalAmount(BigDecimal.ZERO);

        BigDecimal total = BigDecimal.ZERO;
        for (OrderItemRequest itemRequest : request.items()) {
            Product product = productService.getEntity(itemRequest.productId());
            if (product.getStockQuantity() < itemRequest.quantity()) {
                throw new BadRequestException("Insufficient stock for " + product.getName());
            }
            product.setStockQuantity(product.getStockQuantity() - itemRequest.quantity());
            productService.save(product);

            OrderItem item = new OrderItem();
            item.setOrder(order);
            item.setProduct(product);
            item.setQuantity(itemRequest.quantity());
            item.setPrice(product.getPrice());
            order.getItems().add(item);
            total = total.add(product.getPrice().multiply(BigDecimal.valueOf(itemRequest.quantity())));
        }
        order.setTotalAmount(total);
        Order savedOrder = orderRepository.save(order);

        Invoice invoice = new Invoice();
        invoice.setOrder(savedOrder);
        invoice.setInvoiceDate(LocalDateTime.now());
        invoice.setAmount(savedOrder.getTotalAmount());
        invoiceRepository.save(invoice);

        return toResponse(savedOrder);
    }

    @Transactional
    public OrderResponse updateStatus(Long id, OrderStatus status) {
        Order order = getEntity(id);
        order.setStatus(status);
        return toResponse(orderRepository.save(order));
    }

    public void delete(Long id) {
        orderRepository.delete(getEntity(id));
    }

    private Order getEntity(Long id) {
        return orderRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Order not found"));
    }

    private OrderResponse toResponse(Order order) {
        List<OrderItemResponse> items = order.getItems().stream()
                .map(item -> new OrderItemResponse(
                        item.getId(),
                        item.getProduct().getId(),
                        item.getProduct().getName(),
                        item.getQuantity(),
                        item.getPrice(),
                        item.getPrice().multiply(BigDecimal.valueOf(item.getQuantity()))))
                .toList();
        InvoiceResponse invoice = invoiceRepository.findByOrderId(order.getId())
                .map(inv -> new InvoiceResponse(inv.getId(), order.getId(), inv.getInvoiceDate(), inv.getAmount()))
                .orElse(null);
        return new OrderResponse(
                order.getId(),
                order.getCustomer().getId(),
                order.getCustomer().getName(),
                order.getOrderDate(),
                order.getTotalAmount(),
                order.getStatus(),
                items,
                invoice
        );
    }
}
