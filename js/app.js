document.addEventListener('DOMContentLoaded', function() {
    const creditProductSelect = document.getElementById('credit-product');
    const creditPriceInput = document.getElementById('credit-price');
    const creditQuantityInput = document.getElementById('credit-quantity');
    const creditAmountInput = document.getElementById('credit-amount');
    const grandTotalInput = document.getElementById('grand-total');

    // Populate product options
    if (typeof products !== 'undefined' && creditProductSelect) {
        products.forEach(product => {
            const option = document.createElement('option');
            option.value = product.name;
            option.textContent = `${product.name} - ₹${product.price.toFixed(2)}`;
            option.dataset.price = product.price;
            creditProductSelect.appendChild(option);
        });
    }

    // Update price and amount when product is selected
    if (creditProductSelect) {
        creditProductSelect.addEventListener('change', function() {
            const selectedOption = this.options[this.selectedIndex];
            const price = selectedOption.dataset.price;
            creditPriceInput.value = price;
            updateTotal();
        });
    }

    // Update total when quantity changes
    if (creditQuantityInput) {
        creditQuantityInput.addEventListener('input', updateTotal);
    }

    function updateTotal() {
        const price = parseFloat(creditPriceInput.value) || 0;
        const quantity = parseInt(creditQuantityInput.value, 10) || 0;
        const total = price * quantity;
        creditAmountInput.value = total.toFixed(2);
        grandTotalInput.value = total.toFixed(2);
    }

    // Dummy functions for the rest of the app to avoid errors
    // In a real application, these would be fully implemented
    function renderCustomers() {}
    function renderCredits() {}
    function renderDashboard() {}

    renderCustomers();
    renderCredits();
    renderDashboard();
});
