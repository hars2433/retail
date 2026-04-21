package com.retailbilling;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.math.BigDecimal;
import java.util.List;
import java.util.Map;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.ResultActions;

import static org.hamcrest.Matchers.greaterThanOrEqualTo;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class ApiIntegrationTests {
    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    void authenticatedCrudAndBillingFlowWorks() throws Exception {
        String token = login("admin@retail.local", "admin123");

        ResultActions categoryResult = postJson("/api/categories", Map.of("name", "Stationery"), token)
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.name").value("Stationery"));
        Long categoryId = idFrom(categoryResult);

        ResultActions productResult = postJson("/api/products", Map.of(
                "name", "Notebook",
                "description", "A4 ruled notebook",
                "price", new BigDecimal("75.50"),
                "stockQuantity", 25,
                "categoryId", categoryId
        ), token)
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.categoryName").value("Stationery"));
        Long productId = idFrom(productResult);

        mockMvc.perform(put("/api/products/{id}", productId)
                        .header("Authorization", bearer(token))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "name", "Notebook Pro",
                                "description", "A4 ruled notebook",
                                "price", new BigDecimal("80.00"),
                                "stockQuantity", 25,
                                "categoryId", categoryId
                        ))))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.name").value("Notebook Pro"));

        ResultActions disposableProduct = postJson("/api/products", Map.of(
                "name", "Disposable Pen",
                "description", "Temporary product for delete test",
                "price", new BigDecimal("10.00"),
                "stockQuantity", 5,
                "categoryId", categoryId
        ), token).andExpect(status().isCreated());
        Long disposableProductId = idFrom(disposableProduct);

        ResultActions customerResult = postJson("/api/customers", Map.of(
                "name", "Test Buyer",
                "email", "buyer@example.com",
                "phone", "+91 9000000000",
                "address", "Test address"
        ), token)
                .andExpect(status().isCreated());
        Long customerId = idFrom(customerResult);

        postJson("/api/orders", Map.of(
                "customerId", customerId,
                "items", List.of(Map.of("productId", productId, "quantity", 2))
        ), token)
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.totalAmount").value(160.00))
                .andExpect(jsonPath("$.invoice.id").isNumber());

        mockMvc.perform(get("/api/orders").header("Authorization", bearer(token)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()", greaterThanOrEqualTo(1)));

        mockMvc.perform(get("/api/dashboard").header("Authorization", bearer(token)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.orderCount", greaterThanOrEqualTo(1)));

        mockMvc.perform(delete("/api/products/{id}", disposableProductId).header("Authorization", bearer(token)))
                .andExpect(status().isNoContent());
    }

    private String login(String email, String password) throws Exception {
        String body = objectMapper.writeValueAsString(Map.of("email", email, "password", password));
        String json = mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isOk())
                .andReturn()
                .getResponse()
                .getContentAsString();
        return objectMapper.readTree(json).get("token").asText();
    }

    private ResultActions postJson(String url, Object payload, String token) throws Exception {
        return mockMvc.perform(post(url)
                        .header("Authorization", bearer(token))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(payload)));
    }

    private String bearer(String token) {
        return "Bearer " + token;
    }

    private Long idFrom(ResultActions resultActions) throws Exception {
        String response = resultActions.andReturn().getResponse().getContentAsString();
        JsonNode node = objectMapper.readTree(response);
        return node.get("id").asLong();
    }
}
