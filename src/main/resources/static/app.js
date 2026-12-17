
const API_URL = "/api/items";

const itemForm = document.getElementById("itemForm");
const itemsList = document.getElementById("itemsList");
const formMessage = document.getElementById("formMessage");
const submitButton = document.getElementById("submitButton");
const searchInput = document.getElementById("searchInput");

// Display messages
function showMessage(message, type) {
    formMessage.textContent = message;
    formMessage.className = "message " + type;
}

// Load all items
async function loadItems() {
    itemsList.textContent = "Loading items...";

    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Could not load items.");
        }

        const items = await response.json();
        displayItems(items);

    } catch (error) {
        itemsList.textContent =
            "Unable to connect to the server. Please try again.";
        console.error(error);
    }
}

// Display item cards safely
function displayItems(items) {
    itemsList.replaceChildren();

    const query = searchInput.value.trim().toLowerCase();

    const filteredItems = items.filter(item => {
        return (
            (item.title || "").toLowerCase().includes(query) ||
            (item.location || "").toLowerCase().includes(query)
        );
    });

    if (filteredItems.length === 0) {
        itemsList.textContent = "No items found.";
        return;
    }

    filteredItems.forEach(item => {
        const card = document.createElement("article");
        card.className = "item-card";

        const heading = document.createElement("h3");
        heading.textContent = item.title || "Untitled item";

        const description = document.createElement("p");
        description.textContent =
            "Description: " + (item.description || "Not provided");

        const location = document.createElement("p");
        location.textContent =
            "Location: " + (item.location || "Not provided");

        const id = document.createElement("p");
        id.textContent = "Item ID: " + item.id;

        const status = document.createElement("span");
        status.className = "status " + item.status;
        status.textContent = item.status;

        const actions = document.createElement("div");
        actions.className = "card-actions";

        const statusSelect = document.createElement("select");

        ["LOST", "FOUND", "CLAIMED"].forEach(value => {
            const option = document.createElement("option");
            option.value = value;
            option.textContent = value;
            statusSelect.appendChild(option);
        });

        statusSelect.value = item.status;

        const updateButton = document.createElement("button");
        updateButton.textContent = "Update status";
        updateButton.addEventListener("click", () => {
            updateStatus(item.id, statusSelect.value);
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete item";
        deleteButton.className = "delete-button";
        deleteButton.addEventListener("click", () => {
            deleteItem(item.id);
        });

        actions.append(statusSelect, updateButton, deleteButton);

        card.append(heading, id, description, location,
                    status, actions);

        itemsList.appendChild(card);
    });
}

// Create a new item
itemForm.addEventListener("submit", async event => {
    event.preventDefault();

    submitButton.disabled = true;
    submitButton.textContent = "Submitting...";

    const desiredStatus = document.getElementById("status").value;

    const item = {
        title: document.getElementById("title").value.trim(),
        description: document.getElementById("description").value.trim(),
        location: document.getElementById("location").value.trim()
    };

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(item)
        });

        if (!response.ok) {
            throw new Error("Unable to create item.");
        }

        const createdItem = await response.json();

        // The current backend creates items with LOST status.
        // Change it to FOUND if the user selected FOUND.
        if (desiredStatus !== "LOST") {
            const updateResponse = await fetch(
                `${API_URL}/${createdItem.id}/status`,
                {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({ status: desiredStatus })
                }
            );

            if (!updateResponse.ok) {
                throw new Error(
                    "Item was created, but its status could not be updated."
                );
            }
        }

        showMessage("Item reported successfully!", "success");
        itemForm.reset();
        await loadItems();

    } catch (error) {
        showMessage(error.message, "error");
        console.error(error);
    } finally {
        submitButton.disabled = false;
        submitButton.textContent = "Submit report";
    }
});

// Update item status
async function updateStatus(id, status) {
    try {
        const response = await fetch(`${API_URL}/${id}/status`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ status })
        });

        if (!response.ok) {
            throw new Error("Could not update item status.");
        }

        alert("Item status updated successfully!");
        await loadItems();

    } catch (error) {
        alert(error.message);
        console.error(error);
    }
}

// Delete item
async function deleteItem(id) {
    if (!confirm("Are you sure you want to delete this item?")) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Could not delete item.");
        }

        alert("Item deleted successfully!");
        await loadItems();

    } catch (error) {
        alert(error.message);
        console.error(error);
    }
}

// Search items
searchInput.addEventListener("input", loadItems);

// Refresh items
document.getElementById("refreshButton")
    .addEventListener("click", loadItems);

// Load items when page opens
loadItems();
