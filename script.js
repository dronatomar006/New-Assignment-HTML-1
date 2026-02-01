const products = [
    { name: "Wireless Headphones", price: 5499, category: "electronics" },
    { name: "Smart Watch", price: 7999, category: "electronics" },
    { name: "Bluetooth Speaker", price: 3499, category: "electronics" },
    { name: "Denim Jacket", price: 2599, category: "fashion" },
    { name: "Running Shoes", price: 4299, category: "fashion" },
    { name: "T-Shirt", price: 999, category: "fashion" },
    { name: "Notebook Set", price: 299, category: "books" },
    { name: "Fiction Novel", price: 499, category: "books" },
    { name: "Leather Wallet", price: 1299, category: "accessories" },
    { name: "Sunglasses", price: 1599, category: "accessories" },
    { name: "Backpack", price: 2199, category: "accessories" },
    { name: "Keyboard", price: 1899, category: "electronics" }
];

const productList = document.getElementById("productList");
const sortSelect = document.getElementById("sortSelect");
const categorySelect = document.getElementById("categorySelect");

function displayProducts(items) {
    productList.innerHTML = "";
    items.forEach(p => {
        productList.innerHTML += `
            <div class="product-card">
                <h4>${p.name}</h4>
                <p class="price">₹${p.price}</p>
                <small>${p.category}</small>
            </div>
        `;
    });
}

function applyFilters() {
    let filtered = [...products];

    const sort = sortSelect.value;
    const category = categorySelect.value;

    if (category !== "all") {
        filtered = filtered.filter(p => p.category === category);
    }

    if (sort === "low-high") {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sort === "high-low") {
        filtered.sort((a, b) => b.price - a.price);
    } else if (sort === "az") {
        filtered.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sort === "za") {
        filtered.sort((a, b) => b.name.localeCompare(a.name));
    }

    displayProducts(filtered);
}

sortSelect.addEventListener("change", applyFilters);
categorySelect.addEventListener("change", applyFilters);

// Initial load
displayProducts(products);