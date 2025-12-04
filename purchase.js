// Simple purchase system for Mukwano Enterprise

// Product data
const products = [
    { id: 1, name: "Cooking Oil (1L)", price: 5500 },
    { id: 2, name: "Cooking Oil (5L)", price: 25000 },
    { id: 3, name: "Bar Soap (100g)", price: 1200 },
    { id: 4, name: "Liquid Detergent (500ml)", price: 3800 },
    { id: 5, name: "Plastic Container (Small)", price: 1500 },
    { id: 6, name: "Plastic Container (Large)", price: 3500 },
    { id: 7, name: "Maize (50kg bag)", price: 85000 },
    { id: 8, name: "Sunflower Seeds (25kg)", price: 45000 },
    { id: 9, name: "Beans (50kg bag)", price: 120000 }
];
// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    // Create product list
    createProductList();
    // Add event listeners
    document.getElementById('checkout-btn').addEventListener('click', placeOrder);
});
// Create the product list with quantity inputs
function createProductList() {
    const productList = document.getElementById('product-list');
    
    products.forEach(product => {
        const productItem = document.createElement('div');
        productItem.className = 'product-item';
        productItem.innerHTML = `
            <div class="product-info">
                <strong>${product.name}</strong> - ${product.price.toLocaleString()} UGX
            </div>
            <div class="product-controls">
                <label>Qty:</label>
                <input type="number" min="0" value="0" id="qty-${product.id}" data-price="${product.price}" onchange="updateTotal()">
            </div>
        `;
        productList.appendChild(productItem);
    });
}
// Calculate and update the total amount
function updateTotal() {
    let total = 0;
    
    products.forEach(product => {
        const quantityInput = document.getElementById(`qty-${product.id}`);
        const quantity = parseInt(quantityInput.value) || 0;
        total += quantity * product.price;
    });
    
    document.getElementById('total-amount').textContent = total.toLocaleString();
}
// Handle order placement
function placeOrder() {
    const total = parseInt(document.getElementById('total-amount').textContent.replace(/,/g, '')) || 0;
    
    if (total === 0) {
        alert('Please select at least one product to order.');
        return;
    }
    // Collect order items
    let orderItems = [];
    products.forEach(product => {
        const quantityInput = document.getElementById(`qty-${product.id}`);
        const quantity = parseInt(quantityInput.value) || 0;
        
        if (quantity > 0) {
            orderItems.push({
                name: product.name,
                quantity: quantity,
                price: product.price,
                subtotal: quantity * product.price
            });
        }
    });
    // Display order summary
    let orderSummary = "Your Order:\n\n";
    orderItems.forEach(item => {
        orderSummary += `${item.name} - ${item.quantity} x ${item.price.toLocaleString()} = ${item.subtotal.toLocaleString()} UGX\n`;
    });
    orderSummary += `\nTotal: ${total.toLocaleString()} UGX\n\n`;
    orderSummary += "Thank you for your order!";
    
    alert(orderSummary);
    // Reset form (in a real app, you would submit to a server)
    products.forEach(product => {
        document.getElementById(`qty-${product.id}`).value = 0;
    });
    updateTotal();
}