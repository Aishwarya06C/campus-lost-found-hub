package com.campus.lostfound;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import com.campus.lostfound.repository.ItemRepository;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
class ItemControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ItemRepository repository;

    @BeforeEach
    void cleanData() {
        repository.clear();
    }

    @Test
    void testReportItem() throws Exception {

        mockMvc.perform(post("/api/items")
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {
                      "title": "Lost Laptop",
                      "description": "Black laptop",
                      "location": "Library"
                    }
                    """))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.title").value("Lost Laptop"))
                .andExpect(jsonPath("$.status").value("LOST"));
    }

    @Test
    void testGetAllItems() throws Exception {

        mockMvc.perform(get("/api/items"))
                .andExpect(status().isOk());
    }

    @Test
    void testUpdateStatus() throws Exception {

        mockMvc.perform(post("/api/items")
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {
                      "title": "Lost Phone",
                      "description": "Android phone",
                      "location": "Classroom"
                    }
                    """))
                .andExpect(status().isCreated());

        mockMvc.perform(patch("/api/items/1/status")
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {"status":"FOUND"}
                    """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("FOUND"));
    }

    @Test
    void testDeleteItem() throws Exception {

        mockMvc.perform(post("/api/items")
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {
                      "title": "Lost Keys",
                      "description": "House keys",
                      "location": "Parking"
                    }
                    """))
                .andExpect(status().isCreated());

        mockMvc.perform(delete("/api/items/1"))
                .andExpect(status().isNoContent());
    }
}