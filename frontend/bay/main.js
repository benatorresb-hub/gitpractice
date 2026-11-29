
// Get HTML elements
const productList = document.querySelector("#products");
const searchInput = document.querySelector("#searchInput");
const maxPriceInput = document.querySelector("#maxPrice");
const minRatingInput = document.querySelector("#minRating");
const sortPriceInput = document.querySelector("#sortPrice");
const resetButton = document.querySelector("#resetButton");

// Get available products
const products = getAvailableProducts();


// Function to render products
function renderProducts(products) {

    // Clear the previous products
    productList.innerHTML = "";

    // Check if there are no products
    if (products.length === 0) {
        const message = document.createElement("li");
        message.textContent = "No products found.";
        productList.appendChild(message);
        return;
    }

    // Loop through all products
    for (const product of products) {

        // Create a list item
        const li = document.createElement("li");

        // Create product name
        const name = document.createElement("h3");
        name.textContent = product.name;

        // Create product price
        const price = document.createElement("p");
        price.textContent = `Price: ${product.price}`;

        // Create product rating
        const rating = document.createElement("p");
        rating.textContent = `Rating: ${product.rating}/10`;

        // Add information to the list item
        li.appendChild(name);
        li.appendChild(price);
        li.appendChild(rating);

        // Add the product to the webpage
        productList.appendChild(li);
    }
}


// Function to search, filter and sort products
function updateProducts() {

    // Start with all products
    let filteredProducts = products;

    // Search products by name
    const searchText = searchInput.value.toLowerCase();

    filteredProducts = filteredProducts.filter(function(product) {
        return product.name.toLowerCase().includes(searchText);
    });

    // Filter products by maximum price
    const maxPrice = maxPriceInput.value;

    if (maxPrice !== "") {
        filteredProducts = filteredProducts.filter(function(product) {
            return product.price <= Number(maxPrice);
        });
    }

    // Filter products by minimum rating
    const minRating = Number(minRatingInput.value);

    filteredProducts = filteredProducts.filter(function(product) {
        return product.rating >= minRating;
    });

    // Sort products by price
    const sortValue = sortPriceInput.value;

    if (sortValue === "low") {
        filteredProducts.sort(function(a, b) {
            return a.price - b.price;
        });
    }

    if (sortValue === "high") {
        filteredProducts.sort(function(a, b) {
            return b.price - a.price;
        });
    }

    // Render the updated products
    renderProducts(filteredProducts);
}


// Listen for search input
searchInput.addEventListener("input", updateProducts);

// Listen for maximum price changes
maxPriceInput.addEventListener("input", updateProducts);

// Listen for minimum rating changes
minRatingInput.addEventListener("change", updateProducts);

// Listen for sorting changes
sortPriceInput.addEventListener("change", updateProducts);


// Reset all filters
resetButton.addEventListener("click", function() {

    searchInput.value = "";
    maxPriceInput.value = "";
    minRatingInput.value = "0";
    sortPriceInput.value = "default";

    renderProducts(products);
});


// Display all products when the page loads
renderProducts(products);
