package com.campus.lostfound.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.campus.lostfound.model.Item;
import com.campus.lostfound.repository.ItemRepository;

@Service
public class ItemService {

    private final ItemRepository repository;

    public ItemService(ItemRepository repository) {
        this.repository = repository;
    }

    public Item reportItem(Item item) {
        if (item.getTitle() == null || item.getTitle().isBlank()) {
            throw new IllegalArgumentException("Title is required");
        }

        if (item.getLocation() == null || item.getLocation().isBlank()) {
            throw new IllegalArgumentException("Location is required");
        }

        item.setId(null);
        item.setStatus("LOST");

        return repository.save(item);
    }

    public List<Item> getAllItems() {
        return repository.findAll();
    }

    public Item getItem(Long id) {
        return repository.findById(id);
    }

    public Item updateStatus(Long id, String status) {
        Item item = repository.findById(id);

        if (item == null) {
            return null;
        }

        if (!List.of("LOST", "FOUND", "CLAIMED").contains(status)) {
            throw new IllegalArgumentException("Invalid status");
        }

        item.setStatus(status);
        return repository.save(item);
    }

    public boolean deleteItem(Long id) {
        if (repository.findById(id) == null) {
            return false;
        }

        repository.deleteById(id);
        return true;
    }
}
