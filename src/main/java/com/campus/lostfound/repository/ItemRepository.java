package com.campus.lostfound.repository;

import java.util.List;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;

import org.springframework.stereotype.Repository;

import com.campus.lostfound.model.Item;

@Repository
public class ItemRepository {

    private final ConcurrentHashMap<Long, Item> items =
            new ConcurrentHashMap<>();

    private final AtomicLong counter = new AtomicLong();

    public Item save(Item item) {
        if (item.getId() == null) {
            item.setId(counter.incrementAndGet());
        }

        items.put(item.getId(), item);
        return item;
    }

    public List<Item> findAll() {
        return List.copyOf(items.values());
    }

    public Item findById(Long id) {
        return items.get(id);
    }

    public void deleteById(Long id) {
        items.remove(id);
    }
    public void clear() {
        items.clear();
        counter.set(0);
    }
}
