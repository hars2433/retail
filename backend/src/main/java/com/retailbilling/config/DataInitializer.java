package com.retailbilling.config;

import com.retailbilling.entity.Category;
import com.retailbilling.entity.Customer;
import com.retailbilling.entity.Product;
import com.retailbilling.entity.Role;
import com.retailbilling.entity.User;
import com.retailbilling.repository.CategoryRepository;
import com.retailbilling.repository.CustomerRepository;
import com.retailbilling.repository.ProductRepository;
import com.retailbilling.repository.UserRepository;
import java.math.BigDecimal;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class DataInitializer {
    @Bean
    CommandLineRunner seedData(UserRepository users, CategoryRepository categories, ProductRepository products,
                               CustomerRepository customers, PasswordEncoder passwordEncoder) {
        return args -> {
            if (!users.existsByEmail("admin@retail.local")) {
                User admin = new User();
                admin.setName("Admin");
                admin.setEmail("admin@retail.local");
                admin.setPassword(passwordEncoder.encode("admin123"));
                admin.setRole(Role.ADMIN);
                users.save(admin);
            }
            if (!users.existsByEmail("user@retail.local")) {
                User user = new User();
                user.setName("Billing User");
                user.setEmail("user@retail.local");
                user.setPassword(passwordEncoder.encode("user123"));
                user.setRole(Role.USER);
                users.save(user);
            }
            if (categories.count() == 0) {
                Category groceries = new Category();
                groceries.setName("Groceries");
                categories.save(groceries);

                Product rice = new Product();
                rice.setName("Premium Rice 5kg");
                rice.setDescription("Long grain rice pack");
                rice.setPrice(new BigDecimal("420.00"));
                rice.setStockQuantity(40);
                rice.setCategory(groceries);
                products.save(rice);
            }
            if (customers.count() == 0) {
                Customer customer = new Customer();
                customer.setName("Aarav Sharma");
                customer.setEmail("aarav@example.com");
                customer.setPhone("+91 9876543210");
                customer.setAddress("MG Road, Bengaluru");
                customers.save(customer);
            }
        };
    }
}
